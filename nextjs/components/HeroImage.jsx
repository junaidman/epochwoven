'use client';
import {useState} from 'react';
export default function HeroImage(){const [failed,setFailed]=useState(false);return failed?null:<img className="hero-image" src="https://raw.githubusercontent.com/junaidman/epochwoven/main/images/homepage-hero.webp" alt="Epochwoven editorial landscape" onError={()=>setFailed(true)}/>;}
