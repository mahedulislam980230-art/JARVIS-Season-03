import React from "react";
import {registerRoot} from "remotion";
import {Composition} from "remotion";
import {AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig, Audio, staticFile} from "remotion";

const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pulse = 1 + Math.sin(frame / 12) * 0.04;
  const intro = spring({frame, fps, config:{damping:14}});
  const rotate = frame * 0.7;
  const scene = Math.floor(frame / 300);
  const titles = ["পৃথিবীর অজানা রহস্য", "মহাবিশ্বের বিস্ময়", "জানার আছে আরও অনেক কিছু"];
  const title = titles[Math.min(scene, 2)];

  return (
    <AbsoluteFill style={{
      background:"radial-gradient(ellipse at 50% 35%, #123b68 0%, #071426 48%, #020711 100%)",
      color:"white",fontFamily:"Noto Sans Bengali, sans-serif",overflow:"hidden"
    }}>
      <AbsoluteFill style={{opacity:0.18,backgroundImage:"linear-gradient(#65caff 1px,transparent 1px),linear-gradient(90deg,#65caff 1px,transparent 1px)",backgroundSize:"70px 70px"}}/>
      {Array.from({length:35},(_,i)=>{
        const x=(i*137)%1080, y=(i*251+frame*0.5)%1920;
        return <div key={i} style={{position:"absolute",left:x,top:y,width:3+(i%3),height:3+(i%3),borderRadius:20,background:"#72d8ff",opacity:0.3+(i%5)*0.1}}/>;
      })}
      <div style={{position:"absolute",width:620,height:620,border:"2px solid #39bfff55",borderRadius:"50%",left:230,top:400,transform:`rotate(${rotate}deg) scale(${pulse})`}}/>
      <div style={{position:"absolute",width:460,height:460,border:"1px solid #b26dff88",borderRadius:"50%",left:310,top:480,transform:`rotate(${-rotate*1.4}deg)`}}/>
      <div style={{position:"absolute",width:180,height:180,borderRadius:"50%",left:450,top:620,background:"radial-gradient(circle at 35% 30%,#9beaff,#1769ad 55%,#07152b)",boxShadow:"0 0 90px #168fff88",transform:`scale(${pulse})`}}/>
      <div style={{position:"absolute",top:180,left:0,right:0,textAlign:"center",fontSize:30,letterSpacing:8,color:"#77dfff",opacity:intro}}>J A R V I S  •  S H O R T S</div>
      <div style={{position:"absolute",top:1190,left:70,right:70,textAlign:"center",fontSize:64,fontWeight:900,lineHeight:1.5,transform:`translateY(${(1-intro)*80}px)`,opacity:intro,textShadow:"0 5px 35px #168fff"}}>
        {title}
      </div>
      <div style={{position:"absolute",top:1450,left:120,right:120,textAlign:"center",fontSize:29,color:"#b7d9ef",opacity:interpolate(frame%300,[0,30,270,300],[0,1,1,0])}}>
        প্রতিদিন নতুন কিছু জানুন
      </div>
      <div style={{position:"absolute",bottom:100,left:100,right:100,height:5,background:"#ffffff22",borderRadius:20}}>
        <div style={{height:5,width:`${(frame/900)*100}%`,background:"#4bd5ff",borderRadius:20}}/>
      </div>
      <Audio src={staticFile("voice.mp3")} volume={0.95}/>
    </AbsoluteFill>
  );
};

const Root = () => <Composition id="JARVIS" component={Scene} durationInFrames={900} fps={30} width={1080} height={1920}/>;

registerRoot(Root);
