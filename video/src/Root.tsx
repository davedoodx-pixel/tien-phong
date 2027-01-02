import {Composition, Still, staticFile, CalculateMetadataFunction} from 'remotion';
import {Tap, TapProps, FPS, chia, Hook} from './Tap';

const trong: TapProps = {tap: {so: 0, hook: [], nhan: '', phan: '', canh: []}};
const nap: CalculateMetadataFunction<TapProps> = async () => {
  const tap = await (await fetch(staticFile('tap.json'))).json();
  const {tong} = chia(tap);
  return {props: {tap}, durationInFrames: tong};
};
export const Root = () => (
  <>
    <Composition id="Tap" component={Tap} width={1080} height={1920} fps={FPS} durationInFrames={1} defaultProps={trong} calculateMetadata={nap} />
    <Still id="Bia" component={Hook} width={1080} height={1920} defaultProps={trong} calculateMetadata={async (a) => ({props: (await nap(a)).props})} />
  </>
);
