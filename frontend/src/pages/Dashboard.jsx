import React, { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, BarChart3, Plus, Edit2, Trash2, Maximize2, Minimize2, TrendingUp, TrendingDown,
  Minus, Sparkles, Zap, Sun, Moon, Menu, X, Send, Loader2, Database, Download, Search, ArrowUpDown,
  Check, Copy, Table, HelpCircle } from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis,
  YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { api } from "../api";
import "./Dashboard.css";

const PALETTE = [ "#4F46E5", "#06B6D4", "#10B981", "#F59E0B", "#EC4899", "#8B5CF6", "#3B82F6", "#14B8A6" ];

export default function Dashboard({ fileMeta: propFileMeta, onBack, theme, onThemeToggle }) {
  const location = useLocation();
  const navigate = useNavigate();

  const fileMeta = propFileMeta || location.state?.fileMeta || {};
  const summary = fileMeta?.summary || {};

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate("/getstarted");
    }
  };

  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [focusedChart, setFocusedChart] = useState(null);
  const [chartSortOrders, setChartSortOrders] = useState({});
  const [copiedIdx, setCopiedIdx] = useState(null);

  const rawData = useMemo(() => {
    const list = fileMeta?.raw_data || fileMeta?.data || fileMeta?.rows;
    if (Array.isArray(list) && list.length > 0) {
      return list;
    }

    if (Array.isArray(fileMeta?.charts) && fileMeta.charts.length > 0) {
      const firstChart = fileMeta.charts[0];
      if (firstChart.labels && firstChart.values) {
        return firstChart.labels.map((lbl, idx) => ({
          Item: lbl,
          Value: firstChart.values[idx] || 0
        }));
      }
    }
    return [];
  }, [fileMeta]);

  const availableColumns = useMemo(() => {
    if (!rawData.length) return { dimensions: ["Item"], measures: ["Value"] };
    const firstRow = rawData[0];
    const dimensions = [];
    const measures = [];

    Object.keys(firstRow).forEach((key) => {
      const val = firstRow[key];
      if (typeof val === "number" || (!isNaN(Number(val)) && val !== "" && val !== null)) {
        measures.push(key);
      } else {
        dimensions.push(key);
      }
    });

    return {
      dimensions: dimensions.length ? dimensions : Object.keys(firstRow),
      measures: measures.length ? measures : []
    };
  }, [rawData]);

  const computeAggregation = (dimField, measureField, method = "sum") => {
    const buckets = {};
    const counts = {};

    if (!rawData.length) return { labels: [], values: [] };

    rawData.forEach((row) => {
      const dimKey = String(row[dimField] ?? "Other");
      const val = Number(row[measureField]) || 0;

      if (!buckets[dimKey]) {
        buckets[dimKey] = 0;
        counts[dimKey] = 0;
      }

      if (method === "count") {
        buckets[dimKey] += 1;
      } else if (method === "max") {
        buckets[dimKey] = Math.max(buckets[dimKey], val);
      } else {
        buckets[dimKey] += val;
        counts[dimKey] += 1;
      }
    });

    if (method === "avg") {
      Object.keys(buckets).forEach((k) => {
        buckets[k] = Math.round(buckets[k] / (counts[k] || 1));
      });
    }

    return {
      labels: Object.keys(buckets),
      values: Object.values(buckets)
    };
  };

  const initialCharts = useMemo(() => {
    if ((!rawData || !rawData.length) && Array.isArray(fileMeta?.charts) && fileMeta.charts.length > 0) {
      return fileMeta.charts.map((c, i) => ({
        id: `bc-${i}`,
        title: c.title || `Report Visual ${i + 1}`,
        type: c.type || (i % 2 === 0 ? "bar" : "line"),
        dimension: "Label",
        measure: "Value",
        aggregation: "sum",
        labels: c.labels || [],
        values: c.values || []
      }));
    }

    const { dimensions, measures } = availableColumns;
    if (!rawData.length || !dimensions.length) return [];

    const dim1 = dimensions[0];
    const dim2 = dimensions[1] || dimensions[0];
    const m1 = measures[0] || null;
    const m2 = measures[1] || m1;
    const m3 = measures[2] || m2 || m1;

    const generated = [];

    // Chart 1: Bar
    generated.push({
      id: "c-1",
      title: m1 ? `Total ${m1} by ${dim1}` : `Record Count by ${dim1}`,
      type: "bar",
      dimension: dim1,
      measure: m1 || dim1,
      aggregation: m1 ? "sum" : "count",
      ...computeAggregation(dim1, m1 || dim1, m1 ? "sum" : "count")
    });

    // Chart 2: Pie
    generated.push({
      id: "c-2",
      title: m2 ? `${m2} Share by ${dim2}` : `Share by ${dim2}`,
      type: "pie",
      dimension: dim2,
      measure: m2 || dim2,
      aggregation: m2 ? "sum" : "count",
      ...computeAggregation(dim2, m2 || dim2, m2 ? "sum" : "count")
    });

    // Chart 3: Trend Line
    generated.push({
      id: "c-3",
      title: m1 ? `Average ${m1} across ${dim1}` : `Trend across ${dim1}`,
      type: "line",
      dimension: dim1,
      measure: m1 || dim1,
      aggregation: m1 ? "avg" : "count",
      ...computeAggregation(dim1, m1 || dim1, m1 ? "avg" : "count")
    });

    // Chart 4: Volume Area
    generated.push({
      id: "c-4",
      title: `Volume (Entries) by ${dim2}`,
      type: "area",
      dimension: dim2,
      measure: dim2,
      aggregation: "count",
      ...computeAggregation(dim2, dim2, "count")
    });

    // Chart 5: Peak Values
    generated.push({
      id: "c-5",
      title: m3 ? `Max ${m3} by ${dim1}` : `Peak Frequency by ${dim1}`,
      type: "bar",
      dimension: dim1,
      measure: m3 || dim1,
      aggregation: m3 ? "max" : "count",
      ...computeAggregation(dim1, m3 || dim1, m3 ? "max" : "count")
    });

    // Chart 6: Cumulative Area
    generated.push({
      id: "c-6",
      title: m2 ? `Cumulative ${m2} by ${dim2}` : `Distribution Breakdown (${dim1})`,
      type: "area",
      dimension: m2 ? dim2 : dim1,
      measure: m2 || dim1,
      aggregation: m2 ? "sum" : "count",
      ...computeAggregation(m2 ? dim2 : dim1, m2 || dim1, m2 ? "sum" : "count")
    });

    return generated;
  }, [availableColumns, rawData, fileMeta]);

  const [charts, setCharts] = useState(initialCharts);

  useEffect(() => {
    setCharts(initialCharts);
  }, [initialCharts]);

  const predefinedQuestions = useMemo(() => {
    if (summary.suggested_questions && summary.suggested_questions.length >= 4) {
      return summary.suggested_questions;
    }

    const { dimensions, measures } = availableColumns;
    const d1 = dimensions[0] || "category";
    const d2 = dimensions[1] || d1;
    const m1 = measures[0] || "records";
    const m2 = measures[1] || m1;

    return [
      `Which ${d1} generated the highest total ${m1}?`,
      `What is the average ${m2} across each ${d1}?`,
      `Show the top 3 best performing ${d2}s by volume.`,
      `Are there any clear anomalies or outliers in this dataset?`,
      `Provide an executive summary of total ${m1} and overall health.`,
      `Which ${d1} has the lowest contribution and needs attention?`
    ];
  }, [summary, availableColumns]);

  const metrics = summary.key_metrics?.length ? summary.key_metrics : [
    { label: "Total Records", value: rawData.length ? rawData.length.toLocaleString() : "Live", trend: "up", delta: "OK" },
    { label: "Dimensions", value: `${availableColumns.dimensions.length} Fields`, trend: "neutral", delta: "Ready" },
    { label: "Measures", value: `${availableColumns.measures.length} Numeric`, trend: "up", delta: "Active" },
    { label: "Charts Generated", value: `${charts.length} Views`, trend: "up", delta: "Rendered" }
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingChartId, setEditingChartId] = useState(null);
  const [modalForm, setModalForm] = useState({
    title: "",
    type: "bar",
    dimension: "",
    measure: "",
    aggregation: "sum"
  });

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullScreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullScreen(false)).catch(() => {});
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  const toggleSort = (chartId) => {
    setChartSortOrders((prev) => ({
      ...prev,
      [chartId]: prev[chartId] === "desc" ? "asc" : "desc"
    }));
  };

  const openAddModal = () => {
    const defaultDim = availableColumns.dimensions[0] || "Dimension";
    const defaultMeasure = availableColumns.measures[0] || defaultDim;
    setEditingChartId(null);
    setModalForm({
      title: `${defaultMeasure} Breakdown`,
      type: "bar",
      dimension: defaultDim,
      measure: defaultMeasure,
      aggregation: availableColumns.measures.length ? "sum" : "count"
    });
    setIsModalOpen(true);
  };

  const openEditModal = (chart) => {
    setEditingChartId(chart.id);
    setModalForm({
      title: chart.title,
      type: chart.type,
      dimension: chart.dimension || availableColumns.dimensions[0],
      measure: chart.measure || availableColumns.measures[0] || availableColumns.dimensions[0],
      aggregation: chart.aggregation || "sum"
    });
    setIsModalOpen(true);
  };

  const handleSaveModal = (e) => {
    e.preventDefault();
    const aggResult = computeAggregation(
      modalForm.dimension,
      modalForm.measure,
      modalForm.aggregation
    );

    const config = {
      title: modalForm.title || `${modalForm.measure} by ${modalForm.dimension}`,
      type: modalForm.type,
      dimension: modalForm.dimension,
      measure: modalForm.measure,
      aggregation: modalForm.aggregation,
      labels: aggResult.labels,
      values: aggResult.values
    };

    if (editingChartId) {
      setCharts((prev) =>
        prev.map((c) => (c.id === editingChartId ? { ...c, ...config } : c))
      );
    } else {
      setCharts((prev) => [{ id: `c-${Date.now()}`, ...config }, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteChart = (id) => {
    setCharts((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAsk = async (queryText) => {
    const text = (queryText || question).trim();
    if (!text || loading) return;
    setQuestion("");
    setSidebarOpen(false);
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    try {
      const res = await api.post("/api/ask", {
        file_id: fileMeta?.file_id,
        question: text,
      });
      setMessages((prev) => [...prev, { role: "ai", text: res.data.answer }]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Could not fetch answer: " + (e.response?.data?.detail || "Execution failed.") }
      ]);
    }
    setLoading(false);
  };

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const isDark = theme === "dark";

  return (
    <div className={`v-pbi-root ${isDark ? "dark" : ""}`}>
      <div
        className={`v-pbi-backdrop ${sidebarOpen ? "is-visible" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`v-pbi-sidebar ${sidebarOpen ? "is-open" : ""}`}>
        <div className="v-pbi-brand">
          <div className="v-pbi-badge-icon"><Zap size={14} /></div>
          <span>ANALYTICS STUDIO</span>
        </div>

        <button className="v-back-action" onClick={handleBack}>
          <ArrowLeft size={13} />
          <span>Change Dataset</span>
        </button>

        <div className="v-pbi-dataset-meta">
          <div className="v-meta-header">
            <Database size={12} />
            <span>DATA LAKE SOURCE</span>
          </div>
          <div className="v-meta-name" title={fileMeta?.filename}>
            {fileMeta?.filename || "Active_Session.csv"}
          </div>
          <div className="v-meta-badges">
            <span>{rawData.length} Rows</span>
            <span>{charts.length} Visuals</span>
          </div>
        </div>

        <button className="v-btn-add-visual" onClick={openAddModal}>
          <Plus size={14} />
          <span>Add Custom Visual</span>
        </button>

        {summary.top_insight && (
          <div className="v-pbi-intel insight">
            <div className="v-intel-head">
              <Sparkles size={12} />
              <span>KEY OBSERVATION</span>
            </div>
            <p>{summary.top_insight}</p>
          </div>
        )}

        <div className="v-query-prompts">
          <div className="v-prompts-head-row" style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
            <HelpCircle size={13} style={{ color: "var(--v-accent, #6366F1)" }} />
            <span className="v-prompts-title" style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.05em" }}>
              SUGGESTED AI QUERIES
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {predefinedQuestions.map((q, idx) => (
              <button
                key={idx}
                className="v-prompt-pill"
                onClick={() => handleAsk(q)}
                style={{
                  textAlign: "left",
                  lineHeight: "1.35",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "6px"
                }}
              >
                <Sparkles size={12} style={{ marginTop: "2px", flexShrink: 0, opacity: 0.7 }} />
                <span>{q}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <main className="v-pbi-canvas" id="v-printable-canvas">
        <header className="v-canvas-navbar">
          <div className="v-canvas-nav-left">
            <button className="v-mobile-toggle" onClick={() => setSidebarOpen(true)}>
              <Menu size={18} />
            </button>
            <div className="v-canvas-path">
              <span className="v-status-dot"></span>
              Workspace // <strong>{fileMeta?.filename || "Report Overview"}</strong>
            </div>
          </div>

          <div className="v-canvas-toolbar">
            <div className="v-search-bar">
              <Search size={14} className="v-search-icon" />
              <input
                type="text"
                placeholder="Filter categories or labels..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button className="v-clear-search" onClick={() => setSearchTerm("")}>
                  <X size={12} />
                </button>
              )}
            </div>

            <button className="v-toolbar-btn" onClick={openAddModal} title="Add New Visual">
              <Plus size={14} />
              <span className="v-hide-mobile">Add Chart</span>
            </button>

            <button className="v-toolbar-btn" onClick={handleExportPDF} title="Download / Export as PDF">
              <Download size={14} />
              <span className="v-hide-mobile">Export PDF</span>
            </button>

            <button className="v-toolbar-btn" onClick={toggleFullScreen} title="Toggle Full Screen">
              {isFullScreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>

            <button className="v-toolbar-btn" onClick={onThemeToggle} title="Switch Dark/Light Theme">
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </header>

        <section className="v-kpi-band">
          {metrics.map((kpi, idx) => (
            <div key={idx} className="v-pbi-kpi-card">
              <div className="v-kpi-top">
                <span className="v-kpi-label">{kpi.label}</span>
                <span className={`v-kpi-delta ${kpi.trend}`}>
                  {kpi.trend === "up" ? <TrendingUp size={11} /> : kpi.trend === "down" ? <TrendingDown size={11} /> : <Minus size={11} />}
                  {kpi.delta || "+0.0%"}
                </span>
              </div>
              <div className="v-kpi-number">{kpi.value}</div>
            </div>
          ))}
        </section>

        <div className="v-grid-controls-head">
          <div className="v-grid-head-left">
            <span className="v-mono-badge">[ LIVE CHARTS CANVAS ]</span>
            <h2 className="v-grid-title">
              Visual Reports ({charts.length})
              {searchTerm && <span className="v-filter-notice">Filtered by: &quot;{searchTerm}&quot;</span>}
            </h2>
          </div>
        </div>

        {charts.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: "var(--v-text-muted, #94A3B8)" }}>
            No visual charts could be generated. Try clicking <strong>&quot;Add Custom Visual&quot;</strong> in the sidebar.
          </div>
        ) : (
          <section className="v-pbi-charts-grid">
            {charts.map((c, i) => {
              let filteredLabels = c.labels || [];
              let filteredValues = c.values || [];

              if (searchTerm) {
                const matchedIndices = filteredLabels
                  .map((lbl, idx) => (String(lbl).toLowerCase().includes(searchTerm.toLowerCase()) ? idx : -1))
                  .filter((idx) => idx !== -1);

                filteredLabels = matchedIndices.map((idx) => filteredLabels[idx]);
                filteredValues = matchedIndices.map((idx) => filteredValues[idx]);
              }

              const sortOrder = chartSortOrders[c.id];
              let chartData = filteredLabels.map((lbl, idx) => ({
                name: lbl,
                val: filteredValues[idx] || 0
              }));

              if (sortOrder === "desc") {
                chartData.sort((a, b) => b.val - a.val);
              } else if (sortOrder === "asc") {
                chartData.sort((a, b) => a.val - b.val);
              }

              const totalSum = chartData.reduce((acc, curr) => acc + curr.val, 0);

              return (
                <div key={c.id} className="v-pbi-chart-box">
                  <div className="v-chart-box-header">
                    <div className="v-box-title">
                      <BarChart3 size={14} className="v-box-icon" />
                      <span>{c.title}</span>
                    </div>

                    <div className="v-box-actions">
                      <button
                        className={`v-btn-box-action ${sortOrder ? "active" : ""}`}
                        onClick={() => toggleSort(c.id)}
                        title={`Sort ${sortOrder === "desc" ? "Ascending" : "Descending"}`}
                      >
                        <ArrowUpDown size={12} />
                      </button>
                      <button
                        className="v-btn-box-action"
                        onClick={() => setFocusedChart({ ...c, chartData, totalSum })}
                        title="Inspect in Focus Mode"
                      >
                        <Maximize2 size={12} />
                      </button>
                      <button className="v-btn-box-action" onClick={() => openEditModal(c)} title="Edit Visual">
                        <Edit2 size={12} />
                      </button>
                      <button className="v-btn-box-action danger" onClick={() => handleDeleteChart(c.id)} title="Delete Visual">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="v-chart-binding-badge">
                    <span>Dimension: <strong>{c.dimension || "X"}</strong></span>
                    <span>Total: <strong>{totalSum.toLocaleString()}</strong></span>
                  </div>

                  <div className="v-box-render-zone">
                    <ResponsiveContainer width="100%" height={230}>
                      {c.type === "pie" ? (
                        <PieChart>
                          <Pie
                            data={chartData}
                            dataKey="val"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={80}
                            paddingAngle={3}
                          >
                            {chartData.map((_, j) => (
                              <Cell key={j} fill={PALETTE[j % PALETTE.length]} stroke="transparent" />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={tooltipStyles(isDark)} />
                          <Legend iconSize={8} wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                        </PieChart>
                      ) : c.type === "line" ? (
                        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1E293B" : "#F1F5F9"} vertical={false} />
                          <XAxis dataKey="name" tick={{ fill: isDark ? "#64748B" : "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill: isDark ? "#64748B" : "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={tooltipStyles(isDark)} />
                          <Line type="monotone" dataKey="val" stroke={PALETTE[i % PALETTE.length]} strokeWidth={2.5} dot={{ r: 3, fill: PALETTE[i % PALETTE.length] }} />
                        </LineChart>
                      ) : c.type === "area" ? (
                        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id={`area-${c.id}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={PALETTE[i % PALETTE.length]} stopOpacity={0.3} />
                              <stop offset="95%" stopColor={PALETTE[i % PALETTE.length]} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1E293B" : "#F1F5F9"} vertical={false} />
                          <XAxis dataKey="name" tick={{ fill: isDark ? "#64748B" : "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill: isDark ? "#64748B" : "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={tooltipStyles(isDark)} />
                          <Area type="monotone" dataKey="val" stroke={PALETTE[i % PALETTE.length]} strokeWidth={2} fillOpacity={1} fill={`url(#area-${c.id})`} />
                        </AreaChart>
                      ) : (
                        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1E293B" : "#F1F5F9"} vertical={false} />
                          <XAxis dataKey="name" tick={{ fill: isDark ? "#64748B" : "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill: isDark ? "#64748B" : "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={tooltipStyles(isDark)} />
                          <Bar dataKey="val" fill={PALETTE[i % PALETTE.length]} radius={[4, 4, 0, 0]} maxBarSize={36} />
                        </BarChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        <section className="v-pbi-nlq-tray">
          <div className="v-nlq-topbar">
            <div className="v-nlq-title">
              <Zap size={14} className="v-cyan-ico" />
              <span>Ask Your Data in Plain English</span>
            </div>
          </div>

          <div className="v-nlq-stream">
            {messages.length === 0 && (
              <div className="v-nlq-empty">
                Ask analytical queries or click any suggestion from the sidebar.
              </div>
            )}
            {messages.map((m, idx) => (
              <div key={idx} className={`v-nlq-bubble ${m.role}`}>
                <div className="v-bubble-head">
                  <strong>{m.role === "ai" ? "ANALYST ENGINE" : "YOU"}</strong>
                  {m.role === "ai" && (
                    <button className="v-copy-chip" onClick={() => copyToClipboard(m.text, idx)}>
                      {copiedIdx === idx ? <Check size={11} /> : <Copy size={11} />}
                    </button>
                  )}
                </div>
                <p>{m.text}</p>
              </div>
            ))}
            {loading && <div className="v-nlq-bubble ai">Calculating aggregate metrics...</div>}
          </div>

          <div className="v-nlq-input-wrap">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAsk()}
              placeholder="Ask anything about your numbers..."
            />
            <button onClick={() => handleAsk()} disabled={loading || !question.trim()}>
              {loading ? <Loader2 size={14} className="v-spin" /> : <Send size={14} />}
            </button>
          </div>
        </section>
      </main>

      {focusedChart && (
        <div className="v-pbi-modal-backdrop" onClick={() => setFocusedChart(null)}>
          <div className="v-pbi-modal-card v-modal-expanded" onClick={(e) => e.stopPropagation()}>
            <div className="v-modal-head">
              <h3>{focusedChart.title} — Detail Inspection</h3>
              <button className="v-btn-close-modal" onClick={() => setFocusedChart(null)}>
                <X size={16} />
              </button>
            </div>

            <div className="v-focus-grid">
              <div className="v-focus-chart-pane">
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={focusedChart.chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1E293B" : "#F1F5F9"} />
                    <XAxis dataKey="name" tick={{ fill: isDark ? "#94A3B8" : "#64748B" }} />
                    <YAxis tick={{ fill: isDark ? "#94A3B8" : "#64748B" }} />
                    <Tooltip contentStyle={tooltipStyles(isDark)} />
                    <Bar dataKey="val" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="v-focus-table-pane">
                <div className="v-table-pane-head">
                  <Table size={13} />
                  <span>Aggregated Data Breakdown</span>
                </div>
                <div className="v-table-scroll">
                  <table className="v-data-table">
                    <thead>
                      <tr>
                        <th>Category / Label</th>
                        <th style={{ textAlign: "right" }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {focusedChart.chartData.map((row, rIdx) => (
                        <tr key={rIdx}>
                          <td>{row.name}</td>
                          <td style={{ textAlign: "right" }}>{row.val.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="v-pbi-modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="v-pbi-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="v-modal-head">
              <h3>{editingChartId ? "Configure Chart Binding" : "Create Visual Measure"}</h3>
              <button className="v-btn-close-modal" onClick={() => setIsModalOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="v-modal-form">
              <div className="v-form-group">
                <label>Chart Title</label>
                <input
                  type="text"
                  required
                  value={modalForm.title}
                  onChange={(e) => setModalForm({ ...modalForm, title: e.target.value })}
                  placeholder="e.g. Sales Breakdown"
                />
              </div>

              <div className="v-form-group">
                <label>Visual Presentation</label>
                <select
                  value={modalForm.type}
                  onChange={(e) => setModalForm({ ...modalForm, type: e.target.value })}
                >
                  <option value="bar">Clustered Column (Bar)</option>
                  <option value="line">Trend Line (Line)</option>
                  <option value="area">Area Chart</option>
                  <option value="pie">Donut / Pie</option>
                </select>
              </div>

              <div className="v-form-row">
                <div className="v-form-group">
                  <label>X-Axis (Dimension)</label>
                  <select
                    value={modalForm.dimension}
                    onChange={(e) => setModalForm({ ...modalForm, dimension: e.target.value })}
                  >
                    {availableColumns.dimensions.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="v-form-group">
                  <label>Y-Axis (Measure Field)</label>
                  <select
                    value={modalForm.measure}
                    onChange={(e) => setModalForm({ ...modalForm, measure: e.target.value })}
                  >
                    {(availableColumns.measures.length ? availableColumns.measures : availableColumns.dimensions).map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="v-form-group">
                <label>Aggregation Function</label>
                <select
                  value={modalForm.aggregation}
                  onChange={(e) => setModalForm({ ...modalForm, aggregation: e.target.value })}
                >
                  <option value="sum">Sum (Total)</option>
                  <option value="avg">Average (Mean)</option>
                  <option value="count">Count (Frequency)</option>
                  <option value="max">Maximum Value</option>
                </select>
              </div>

              <div className="v-modal-footer">
                <button type="button" className="v-btn-cancel" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="v-btn-save">
                  {editingChartId ? "Save Binding" : "Render Visual"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const tooltipStyles = (isDark) => ({
  background: isDark ? "#0F172A" : "#FFFFFF",
  border: `1px solid ${isDark ? "#334155" : "#E2E8F0"}`,
  borderRadius: "8px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  padding: "8px 12px",
  fontFamily: "var(--v-font-mono)",
  fontSize: "12px",
  color: isDark ? "#F8FAFC" : "#0A0E1A"
});