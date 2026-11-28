"use client";
import {useState} from "react";
export default function SiteHeader(){
 const [open,setOpen]=useState(false);
 return <header className="site-header">
  <a className="brand" href="/" aria-label="NUVORA home"><span className="brand-mark">✳</span><span>NUVORA</span></a>
  <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}><span></span><span></span></button>
  <nav className={open?"nav-links open":"nav-links"} onClick={()=>setOpen(false)}>
   <a href="/#about">About</a><a href="/industries">Industries</a><a href="/products">Products</a>
  </nav>
  <a className="nav-cta" href="/contact">Let’s talk <span>↗</span></a>
 </header>
}
