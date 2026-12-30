'use client';
import {createContext,useContext,type ReactNode} from 'react';
const PreviewContext=createContext(false);
export function BusinessContext({preview,children}:{preview:boolean;children:ReactNode}){return <PreviewContext.Provider value={preview}>{children}</PreviewContext.Provider>;}
export function usePreview(){return useContext(PreviewContext);}
