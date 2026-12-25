(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue("--accent").trim();
  var accent2 = style.getPropertyValue("--accent2").trim();
  var ink = style.getPropertyValue("--ink").trim();
  var muted = style.getPropertyValue("--muted").trim();
  var rule = style.getPropertyValue("--rule").trim();
  var bg2 = style.getPropertyValue("--bg2").trim();

  function init(id, option) {
    var el = document.getElementById(id);
    if (!el || typeof echarts === "undefined") return null;
    var chart = echarts.init(el, null, { renderer: "svg" });
    chart.setOption(option);
    window.addEventListener("resize", function () { chart.resize(); });
    return chart;
  }

  init("chart-stage-compare", {
    animation: false,
    color: [accent2, accent],
    tooltip: {
      trigger: "axis",
      appendToBody: true,
      axisPointer: { type: "shadow" },
      backgroundColor: bg2,
      borderColor: rule,
      textStyle: { color: ink, fontSize: 12 }
    },
    legend: {
      bottom: 0,
      icon: "roundRect",
      itemWidth: 10,
      itemHeight: 10,
      textStyle: { color: muted, fontSize: 11 }
    },
    grid: { left: 42, right: 14, top: 18, bottom: 46 },
    xAxis: {
      type: "category",
      data: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      axisLine: { lineStyle: { color: rule } },
      axisTick: { show: false },
      axisLabel: { color: muted, fontSize: 11, formatter: "阶段 {value}" }
    },
    yAxis: {
      type: "value",
      name: "课数",
      nameTextStyle: { color: muted, fontSize: 11 },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: rule, type: "dashed" } },
      axisLabel: { color: muted, fontSize: 11 }
    },
    series: [
      {
        name: "原课表",
        type: "bar",
        data: [0, 10, 5, 5, 10, 16, 4, 63, 0, 0],
        barMaxWidth: 18,
        itemStyle: { borderRadius: [3, 3, 0, 0], color: accent2 }
      },
      {
        name: "修订版",
        type: "bar",
        data: [3, 12, 8, 8, 12, 18, 9, 35, 10, 5],
        barMaxWidth: 18,
        itemStyle: { borderRadius: [3, 3, 0, 0], color: accent },
        label: { show: true, position: "top", color: muted, fontSize: 10 }
      }
    ]
  });

  init("chart-health", {
    animation: false,
    color: [accent2, accent],
    tooltip: {
      trigger: "item",
      appendToBody: true,
      backgroundColor: bg2,
      borderColor: rule,
      textStyle: { color: ink, fontSize: 12 }
    },
    legend: {
      bottom: 0,
      icon: "roundRect",
      itemWidth: 10,
      itemHeight: 10,
      textStyle: { color: muted, fontSize: 11 }
    },
    radar: {
      center: ["50%", "47%"],
      radius: "64%",
      splitNumber: 5,
      axisName: { color: muted, fontSize: 11 },
      splitLine: { lineStyle: { color: rule } },
      splitArea: { show: false },
      axisLine: { lineStyle: { color: rule } },
      indicator: [
        { name: "体系结构", max: 10 },
        { name: "原理深度", max: 10 },
        { name: "动手强度", max: 10 },
        { name: "时效性", max: 10 },
        { name: "评估与安全", max: 10 },
        { name: "可迁移性", max: 10 }
      ]
    },
    series: [
      {
        type: "radar",
        symbolSize: 4,
        data: [
          {
            value: [9, 8.5, 9, 6, 5, 6.5],
            name: "现状",
            lineStyle: { width: 2, color: accent2 },
            itemStyle: { color: accent2 },
            areaStyle: { color: accent2, opacity: 0.10 }
          },
          {
            value: [9.5, 9, 9.5, 8.5, 9, 8.5],
            name: "修订目标",
            lineStyle: { width: 2, color: accent },
            itemStyle: { color: accent },
            areaStyle: { color: accent, opacity: 0.16 }
          }
        ]
      }
    ]
  });
})();
