import React from "react";
import {createRoot} from "react-dom/client";
import {QueryClient,QueryClientProvider} from "@tanstack/react-query";
import {AddRecordModal} from "../src/components/AddRecordModal";
import {useAuthStore} from "../src/store/useAuthStore";
import {useGloriaStore} from "../src/store/useGloriaStore";
useAuthStore.setState({token:null,lang:"en"});
const church = { ...useGloriaStore.getState().church, name: "Synthetic Church" };
const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(<QueryClientProvider client={queryClient}>
  <AddRecordModal isOpen onClose={()=>{(window as any).closeCount=((window as any).closeCount||0)+1;}} church={church}
    accounts={[
      {id:"a",name:"BRL",accountType:"CASH",symbol:"R$"},
      {id:"b",name:"USD",accountType:"CASH",symbol:"$"},
      {id:"c",name:"USD 2",accountType:"CASH",symbol:"$"},
    ]}
    concepts={[{id:"concept",name:"Synthetic Income",type:"INCOME"}]}
    costCenters={[]}
    onSave={async(record)=>{(window as any).record=record;(window as any).calls=((window as any).calls||0)+1; return new Promise((resolve,reject)=>{(window as any).settle=resolve;(window as any).reject=reject;});}}/>
</QueryClientProvider>);
