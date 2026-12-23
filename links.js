/*
 * 지도 링크 설정 파일 (Sola House)
 */
const MAP_OVERRIDES = {
  stay: { naver: "", google: "" },
  emergency: { naver: "", google: "" },
  restaurants: {},
  attractions: {},
  essentials: {}
};

const STAY_QUERY_KO = "동대문구 제기로 19-10";
const STAY_QUERY_EN = "19-10 Jegi-ro, Dongdaemun-gu, Seoul";
const EMERGENCY_QUERY_KO = "고려대학교 안암병원 권역응급의료센터";
const EMERGENCY_QUERY_EN = "Korea University Anam Hospital Emergency Room Seoul";

function naverSearchUrl(query) {
  return "https://map.naver.com/p/search/" + encodeURIComponent(query);
}
function googleSearchUrl(query) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}
function mapLinks(options) {
  const override = options.override || {};
  const naver = override.naver || naverSearchUrl(options.ko);
  const google = override.google || googleSearchUrl(options.en || options.ko);
  const cls = options.compact ? "map-links map-links--compact" : "map-links";
  return (
    '<div class="' + cls + '">' +
    '<a class="map-link" href="' + naver + '" target="_blank" rel="noreferrer">' +
    '<span class="map-dot map-dot--naver">N</span><span>' + options.naverLabel + '</span><b>↗</b></a>' +
    '<a class="map-link" href="' + google + '" target="_blank" rel="noreferrer">' +
    '<span class="map-dot map-dot--google">G</span><span>' + options.googleLabel + '</span><b>↗</b></a>' +
    '</div>'
  );
}
