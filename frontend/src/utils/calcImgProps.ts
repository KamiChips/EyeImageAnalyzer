export const STAGE_WIDTH = 800;
export const STAGE_HEIGHT = 600;

export const calcImgProps = (img: HTMLImageElement) => {
  const ratio = Math.min(STAGE_WIDTH / img.width, STAGE_HEIGHT / img.height);
  const newWidth = img.width * ratio;
  const newHeight = img.height * ratio;
  return { x: (STAGE_WIDTH - newWidth) / 2, y: (STAGE_HEIGHT - newHeight) / 2, width: newWidth, height: newHeight };
};
export default calcImgProps;
