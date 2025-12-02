export const hexToRgba = (hex: string, alpha: number) => {
  if (!/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex)) return "transparent";
  let c: any = hex.substring(1).split("");
  if (c.length === 3) c = [c[0], c[0], c[1], c[1], c[2], c[2]];
  c = "0x" + c.join("");
  return "rgba(" + [ (c >> 16) & 255, (c >> 8) & 255, c & 255 ].join(",") + "," + alpha + ")";
};
export default hexToRgba;
