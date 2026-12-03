/** 地图 URL 构造：与内容模型无关，独立成模块以便单独测试。 */

/** Build 高德通用 marker URL — 手机自动唤起 App，桌面打开网页地图。 */
export function buildAmapMarkerUrl(
  lat: string | number,
  lng: string | number,
  name: string,
): string {
  return `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(name)}`;
}

/** Build 高德静态地图 URL — 返回真实地图缩略图（需要 API Key）。
 * 注意：markers 参数在某些 Key 权限下会返回 infocode 20003，
 * 所以不在服务端 URL 里加 marker，改为前端用 HTML overlay 在图片上叠 pin。 */
export function buildAmapStaticUrl(
  lat: string | number,
  lng: string | number,
  apiKey: string,
  zoom = 15,
  size = '600*360',
): string {
  return `https://restapi.amap.com/v3/staticmap?location=${lng},${lat}&zoom=${zoom}&size=${size}&key=${apiKey}`;
}

/**
 * Build OpenStreetMap 静态地图 URL — 免费、零 Key、真实地图缩略图。
 * 使用德国 staticmap.openstreetmap.de 服务；失败时可用 MapTiler 免费源替换。
 */
export function buildOsmStaticUrl(
  lat: string | number,
  lng: string | number,
  zoom = 15,
  width = 600,
  height = 360,
): string {
  return `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lng}&zoom=${zoom}&size=${width}x${height}&markers=${lng},${lat},red`;
}

/**
 * Resolve 真实静态地图 URL：优先高德（有 Key），否则 fallback OSM（零 Key）。
 * 如果坐标也 pending，返回 null。
 */
export function resolveStaticMapUrl(
  lat: string | number | undefined,
  lng: string | number | undefined,
  apiKey: string | undefined,
  zoom = 15,
): string | null {
  if (lat == null || lng == null || lat === '' || lng === '') return null;
  if (apiKey && apiKey.trim()) {
    return buildAmapStaticUrl(lat, lng, apiKey, zoom);
  }
  return buildOsmStaticUrl(lat, lng, zoom);
}
