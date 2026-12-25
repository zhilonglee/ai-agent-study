(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue("--accent").trim();
  var accent2 = style.getPropertyValue("--accent2").trim();
  var ink = style.getPropertyValue("--ink").trim();
  var muted = style.getPropertyValue("--muted").trim();
  var rule = style.getPropertyValue("--rule").trim();
  var bg2 = style.getPropertyValue("--bg2").trim();

  var el = document.getElementById("chart-cost");
  if (!el || typeof echarts === "undefined") return;

  var chart = echarts.init(el, null, { renderer: "svg" });
  chart.setOption({
    animation: false,
    color: [accent2, accent],
    tooltip: {
      trigger: "axis",
      appendToBody: true,
      axisPointer: { type: "shadow" },
      backgroundColor: bg2,
      borderColor: rule,
      textStyle: { color: ink, fontSize: 14 }
    },
    legend: {
      bottom: 0,
      icon: "roundRect",
      itemWidth: 12,
      itemHeight: 12,
      textStyle: { color: muted, fontSize: 13 }
    },
    grid: { left: 64, right: 18, top: 28, bottom: 54 },
    xAxis: {
      type: "category",
      data: ["GPT-6.2 Sol", "GPT-6.2 Astra"],
      axisLine: { lineStyle: { color: rule } },
      axisTick: { show: false },
      axisLabel: { color: muted, fontSize: 13 }
    },
    yAxis: {
      type: "value",
      name: "账单（美元）",
      nameTextStyle: { color: muted, fontSize: 13 },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: rule, type: "dashed" } },
      axisLabel: { color: muted, fontSize: 13, formatter: "$ {value}" }
    },
    series: [
      {
        name: "无缓存",
        type: "bar",
        data: [2.5, 10.0],
        barMaxWidth: 34,
        itemStyle: { borderRadius: [3, 3, 0, 0], color: accent2 },
        label: {
          show: true,
          position: "top",
          color: muted,
          fontSize: 12,
          formatter: function (p) { return "$" + Number(p.value).toFixed(2); }
        }
      },
      {
        name: "80% 缓存命中",
        type: "bar",
        data: [0.98, 3.92],
        barMaxWidth: 34,
        itemStyle: { borderRadius: [3, 3, 0, 0], color: accent },
        label: {
          show: true,
          position: "top",
          color: muted,
          fontSize: 12,
          formatter: function (p) { return "$" + Number(p.value).toFixed(2); }
        }
      }
    ]
  });
  window.addEventListener("resize", function () { chart.resize(); });
})();
