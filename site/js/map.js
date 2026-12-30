// 카카오맵 SDK를 불러오지 못하면 #map 안의 안내 문구가 그대로 보입니다.
if (window.kakao && kakao.maps) {
  kakao.maps.load(() => {
    const container = document.getElementById('map');
    const position = new kakao.maps.LatLng(36.312218, 126.515834);

    container.replaceChildren();
    const map = new kakao.maps.Map(container, { center: position, level: 3 });
    new kakao.maps.Marker({ map, position, title: '난다펜션' });

    // 페이지를 스크롤하다가 지도가 확대·축소되지 않도록 합니다.
    map.setZoomable(false);
    map.addControl(new kakao.maps.ZoomControl(), kakao.maps.ControlPosition.RIGHT);
  });
}
