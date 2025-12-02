import { Paper } from "@mui/material";
import { Stage, Layer, Image as KonvaImage, Line, Rect, Circle, Group } from "react-konva";
import hexToRgba from "../../utils/hexToRgba";

export default function SegmentationEditorCanvas(props: any) {
  const {
    imageObj, imgProps, stageRef,
    handleMouseDown, handleMouseMove, handleMouseUp,
    masks, isCropMode, STAGE_WIDTH, STAGE_HEIGHT
  } = props;

  return (
    <Paper sx={{ flexGrow: 1, height: "100%", display: "flex", justifyContent: "center", alignItems: "center", backgroundImage: 'conic-gradient(#eee 0.25turn, transparent 0.25turn 0.5turn, #eee 0.5turn 0.75turn, transparent 0.75turn)', backgroundSize: '20px 20px', bgcolor: "#e0e0e0", overflow: "hidden", border: "1px solid #ccc" }}>
      <Stage width={STAGE_WIDTH} height={STAGE_HEIGHT} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} ref={stageRef}>
        <Layer>
          {!isCropMode && imageObj && <KonvaImage image={imageObj} x={imgProps.x} y={imgProps.y} width={imgProps.width} height={imgProps.height} />}
        </Layer>

        <Layer>
          {!isCropMode ? (
            <>
              {masks.map((mask: any, mi: number) => mask.isVisible && (
                <Group key={mask.id || mi}>
                  {mask.rectangles.map((rect: any, i: number) => <Rect key={`r-${mi}-${i}`} x={rect.x} y={rect.y} width={rect.width} height={rect.height} stroke={mask.color} strokeWidth={2} fill={hexToRgba(mask.color, 0.2)} />)}
                  {mask.circles.map((circ: any, i: number) => <Circle key={`c-${mi}-${i}`} x={circ.x} y={circ.y} radius={circ.radius} stroke={mask.color} strokeWidth={2} fill={hexToRgba(mask.color, 0.2)} />)}
                  {mask.lines.map((line: any, i: number) => (
                    <Line key={`l-${mi}-${i}`} points={line.points} stroke={mask.color} strokeWidth={line.strokeWidth} tension={0.5} lineCap="round" lineJoin="round" opacity={line.tool === "eraser" ? 1 : 0.9} globalCompositeOperation={line.tool === "eraser" ? "destination-out" : "source-over"} />
                  ))}
                </Group>
              ))}
            </>
          ) : (
            <Group>
              {masks.map((mask: any, mi: number) => mask.isVisible && (
                <Group key={mask.id || mi}>
                  {mask.rectangles.map((rect: any, i: number) => <Rect key={`r-${mi}-${i}`} x={rect.x} y={rect.y} width={rect.width} height={rect.height} fill="white" />)}
                  {mask.circles.map((circ: any, i: number) => <Circle key={`c-${mi}-${i}`} x={circ.x} y={circ.y} radius={circ.radius} fill="white" />)}
                  {mask.lines.map((line: any, i: number) => <Line key={`l-${mi}-${i}`} points={line.points} stroke="white" strokeWidth={line.strokeWidth} tension={0.5} lineCap="round" lineJoin="round" globalCompositeOperation={line.tool === "eraser" ? "destination-out" : "source-over"} />)}
                </Group>
              ))}
              {imageObj && <KonvaImage image={imageObj} x={imgProps.x} y={imgProps.y} width={imgProps.width} height={imgProps.height} globalCompositeOperation="source-in" />}
            </Group>
          )}
        </Layer>
      </Stage>
    </Paper>
  );
}
