"use client"

import Maincontent from "./Maincontent/Maincontent"
import Sibar from "./Sidebar/Sidebar"

 const DepartmentPage = () => {
     return (
         <>
             <div className="flex justify-between items-start">
                    <Sibar/>
                    <Maincontent />
             </div >
         </>
     )
 }

 export default DepartmentPage