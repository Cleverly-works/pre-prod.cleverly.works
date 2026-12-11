(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,258877,777513,e=>{"use strict";var t,i=e.i(391398),a=e.i(203828),r=e.i(755548),n=e.i(220490),s=e.i(106850),l=e.i(813843),o=e.i(280445),u=e.i(115871),c=e.i(191788);function d(){return(d=Object.assign.bind()).apply(null,arguments)}let p=e=>c.createElement("svg",d({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 23 22",width:"1em",height:"1em"},e),t||(t=c.createElement("path",{fill:"#C1C1C1",d:"M10.504.223a2.35 2.35 0 0 1 1.994 0l9.277 4.34c.36.168.59.533.59.937s-.23.769-.59.937l-9.277 4.34a2.35 2.35 0 0 1-1.994 0l-9.277-4.34a1.04 1.04 0 0 1-.59-.937c0-.4.229-.77.59-.937zm9.013 8.783 2.258 1.057c.36.168.59.533.59.937s-.23.769-.59.937l-9.277 4.34a2.35 2.35 0 0 1-1.994 0l-9.277-4.34A1.04 1.04 0 0 1 .637 11c0-.4.229-.77.59-.937l2.257-1.057 6.45 3.017a3.7 3.7 0 0 0 3.133 0zm-6.45 8.517 6.45-3.017 2.258 1.057c.36.168.59.533.59.937s-.23.769-.59.937l-9.277 4.34a2.35 2.35 0 0 1-1.994 0l-9.277-4.34a1.04 1.04 0 0 1-.59-.937c0-.4.229-.77.59-.937l2.257-1.057 6.45 3.017a3.7 3.7 0 0 0 3.133 0"})));var f=e.i(757436),m=e.i(594301),h=e.i(184696),g=e.i(48441),v=e.i(285835);let b={color:"#5C5C5C",fontSize:"14px",marginBottom:"12px"},y={maxHeight:"45px",overflow:"auto"},x={fontWeight:"600"},S={fontWeight:"300",whiteSpace:"nowrap"},j=(0,o.f)(n.f)(e=>{let{selected:t}=e;return{position:"relative",width:"calc(100% - 60px)",display:"flex",flexDirection:"column",justifyContent:"center",height:"140px",backgroundColor:"#F9F9F9",...!t&&{boxShadow:"0 4px 8px rgba(0, 0, 0, 0.1)",transition:"transform 0.3s ease, box-shadow 0.3s ease","&:hover":{transform:"translateY(-10px)",boxShadow:"0 8px 16px rgba(0, 0, 0, 0.2)"}},...t&&{width:"100%",border:"1px solid #50AEFC"}}}),w=(0,o.f)("div")({position:"relative",width:"12px",marginLeft:"0px !important","&:after":{content:'""',position:"absolute",bottom:"50%",left:"-6px",width:0,height:0,borderLeft:"12px solid transparent",borderRight:"0px solid transparent",borderBottom:"12px solid #50AEFC",transform:"rotate(-45deg)"}}),I=(0,o.f)(n.f)(()=>({width:"60px",display:"flex",justifyContent:"center",alignItems:"center",height:"140px",backgroundColor:"#F9F9F9",boxShadow:"0 4px 8px rgba(0, 0, 0, 0.1)",transition:"transform 0.3s ease, box-shadow 0.3s ease","&:hover":{transform:"translateY(-10px)",boxShadow:"0 8px 16px rgba(0, 0, 0, 0.2)"},"& .MuiCardContent-root":{padding:"0px",display:"flex",justifyContent:"center",alignItems:"center"},"& .stacked-layers":{fontSize:"24px"}}));e.s(["f",0,e=>{let{id:t,number:n,status:o,description:c,supplierId:d,supplierName:M,onSelectJob:_,selected:$,onClose:C}=e,{hasRole:A}=(0,m.f)(),k=A("supplier"),D=A("customer"),V=A("tenant"),T=(0,h.M)(o),{text:O}=[...g.o,...g.w,...g.y].find(e=>{let{value:t}=e;return t===o})||{statusText:""};return(0,i.jsxs)(l.f,{direction:"row",width:"100%",spacing:1,onClick:()=>_({id:t,number:n}),children:[(0,i.jsx)(j,{selected:$,children:(0,i.jsxs)(s.f,{children:[(0,i.jsxs)(l.f,{direction:"row",alignItems:"center",columnGap:2,mb:1.5,children:[(0,i.jsx)(r.f,{onClick:e=>{e.stopPropagation(),a.default.push(`/dashboard/issues/view?id=${n}`).then(()=>C())},color:T,variant:"contained",size:"small",endIcon:(0,i.jsx)(f.default,{}),children:n}),(0,i.jsx)(u.f,{sx:x,variant:"subtitle1",children:O})]}),(0,i.jsx)(l.f,{sx:y,children:(0,i.jsx)(v.f,{maxLength:50,sx:b,children:c})}),!D&&!V&&(0,i.jsxs)(l.f,{children:[(0,i.jsx)(u.f,{variant:"subtitle2",sx:S,children:"Assigned to: "}),(0,i.jsx)(v.f,{maxLength:24,variant:"subtitle2",...d&&!k&&{href:`/dashboard/suppliers/view?id=${d}`,color:"secondary",sx:{"& .MuiTypography-root":{fontSize:"12px"},"&:hover":{cursor:"pointer"}}},children:M||"-"})]})]})}),$&&(0,i.jsx)(w,{}),!$&&(0,i.jsx)(I,{children:(0,i.jsx)(s.f,{children:(0,i.jsx)(p,{className:"stacked-layers"})})})]})}],258877);var M=e.i(58945),_=e.i(648065),$=e.i(942446),C=e.i(44165),A=e.i(199525),k=e.i(362537),D=e.i(879436);let V=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=e.find(e=>"reportSentSupplier"===e.status);return t&&`Report Sent by ${t?.user?.fullName||""}`},T=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=e?.find(e=>"invoiceSent"===e.status);return t&&`Invoice sent by ${t?.user?.fullName||""}`};e.s(["f",0,e=>{let{supplier:t,supplierUser:i,timings:a=[],timingStatus:r,correctStart:n,correctEnd:s,scheduledAt:l,arrivalAnytime:o,compliance:u,supplierOffers:c=[],amountOutstanding:d,reconciledAmount:p,amountOutstandingSupplier:f,reconciledAmountSupplier:h,additionalOperatives:g=M.Z,supplierUserId:v}=e,{hasRole:b}=(0,m.f)(),y=b("customer"),x=b("tenant"),S=b("supplier"),j="onHold"===(0,_.f)(a),w=(0,$.f)({timings:a},"accepted"),I=(0,$.f)({timings:a},"closed"),O="incorrect"===r?s:(0,$.f)({timings:a},"completed"),F=(0,$.f)({timings:a},"complianceRejected"),L=(0,$.f)({timings:a},"complianceApproved"),U=(0,$.f)({timings:a},"customerPaid"),q=!!u,N="incorrect"===r?n:(0,$.f)({timings:a},"inProgress"),P=(0,$.f)({timings:a},"invoiceSent"),J=(0,$.f)({timings:a},"offered"),H=(0,$.f)({timings:a},"pricingChanged"),E=(0,$.f)({timings:a},"quoteAccepted"),R=(0,$.f)({timings:a},"rejected"),Y=(0,$.f)({timings:a},"reportSent"),W=(0,$.f)({timings:a},"reportSentSupplier"),z=(0,$.f)({timings:a},"supplierPaid"),G=(0,$.f)({timings:a},"timingChanged"),B=(0,$.f)({timings:a},"validated"),K=(0,$.f)({timings:a},"updateAcceptOfferInput"),Q=(0,$.f)({timings:a},"supplierCancel"),Z=(0,$.f)({timings:a},"expensesPendingAmount"),X=(0,$.f)({timings:a},"expensesPendingAmountResolved"),ee=l?o?`${(0,k.default)(l).format("D MMM YYYY")} (anytime)`:(0,k.default)(l).format("D MMM YYYY HH:mm"):(0,k.default)(E||w).format("D MMM YYYY HH:mm"),et=c.filter(e=>"cancelled"!==e.status).length,ei=(0,C.$)("adminInvoice",a),ea=(0,C.B)(["adminUplift","adminInvoice"],a),er=(0,C.n)("adminInvoice",a),en=p??0,es=h??0,el=(0,M.G)(g),eo=(0,M.T)({supplierUser:i,supplierUserId:v},g);return[{id:1,active:!0,label:"Job raised",date:(0,$.f)({timings:a},["raised","quoteNew"]),content:[{id:1,active:!0,data:`Created By ${a[0]?.user?.fullName||""}`}]},{id:2,active:!0,label:"Job offered",info:"no assigned suppliers",date:J,content:[{id:1,active:!!(!j&&J&&!N&&!w&&!G&&!H&&c&&c.length>0),data:`Offered to ${et} suppliers`},{id:2,active:!!(!j&&R),data:"Job rejected by supplier"}]},{id:3,active:!0,label:"Accepted",info:"waiting for supplier to accept",date:(0,$.f)({timings:a},"accepted"),content:[{id:1,active:!!((w||E||G||H)&&t&&!y&&!x),data:`Assigned to ${t?.name}`},{id:2,active:!!((w||E)&&i&&!y&&!x),data:`Primary operative: ${i?.fullName}`},...g.length>0?[{id:31,active:!!((w||E)&&!y&&!x),data:`Additional operatives: ${el}`}]:[],{id:3,active:!!(w||E),data:`Arrival time: ${ee}`},{id:4,active:!!(G&&!w&&t),data:`Job timing has changed, supplier needs to Accept the job again and set new
          attendance time`},{id:5,active:!!(H&&!w&&t),data:`Job service or pricing has changed, supplier needs to Accept the job again and
          confirm attendance and operative`},{id:6,active:!!K,data:`Attendance and operative has changed by ${(0,A.f)({timings:a},"updateAcceptOfferInput")}`},{id:7,active:!!Q,data:`Job canceled by ${(0,A.f)({timings:a},"supplierCancel")}`}]},{id:4,active:!0,label:"In progress",info:"waiting for supplier to start",date:N},{id:5,active:!0,label:"Complete",info:"waiting for supplier to complete",date:O},{id:6,active:!0,label:"Report sent",info:"after job complete",date:Y,content:[{id:1,active:!!W,data:"Report submitted by supplier"},{id:2,active:!0,data:V(a)||""}]},{id:7,label:"Customer Sign Off",info:"",date:q&&(L||F),active:q,content:[{id:1,active:!!L,data:`Compliance sing off by ${(0,A.f)({timings:a},"complianceApproved")}`},{id:2,active:!!F,data:`Compliance rejected by ${(0,A.f)({timings:a},"complianceRejected")}`}]},{id:8,label:"Threshold approval",info:"",date:ea?.createdAt||er?.createdAt,active:!!(ei||ea||er),content:[{id:1,active:ei&&!ea&&!er,data:"Awaiting threshold approval"},{id:2,active:!!ea,data:`Threshold approved by ${ea?.user?.fullName}`},{id:3,active:!!er,data:`Threshold rejected by ${er?.user?.fullName}`}]},{id:11,label:"Awaiting expenses pricing",info:"",date:X,active:!!(Z||X)},{id:12,active:!0,label:"Invoices sent",info:"after validation",date:P,content:[{id:1,active:!!B,data:"Job validated"},{id:2,active:!0,data:T(a)||""},{id:3,active:eo&&!y&&!x&&!S,data:M.v}]},{id:13,label:`Customer ${!U?en?"partially paid":"not paid":"paid"}`,date:U,active:!S,content:[{id:1,active:!U&&!!en,data:`Reconciled amount ${(0,D.f)(en)}`},{id:2,active:!U&&!!en,data:`Amount outstanding ${(0,D.f)(d??0)}`}]},{id:14,label:`Supplier ${!z?es?"partially paid":"not paid":"paid"}`,date:z,active:!y&&!x,content:[{id:1,active:!z&&!!es,data:`Reconciled amount ${(0,D.f)(es)}`},{id:2,active:!z&&!!es,data:`Amount outstanding ${(0,D.f)(f??0)}`}]},{id:15,active:!0,label:"Closed",info:"automatically after steps complete",date:I}]}],777513)},173575,e=>{"use strict";var t=e.i(391398),i=e.i(191788),a=e.i(432171),r=e.i(740790),n=e.i(813843),s=e.i(115871),l=e.i(871931),o=e.i(302966),u=e.i(760981),c=e.i(738251),d=e.i(587369),p=e.i(76381),f=e.i(755548),m=e.i(110579),h=e.i(362537);e.i(167241);var g=e.i(256829),v=e.i(285835),b=e.i(218659),y=e.i(258877),x=e.i(624841),S=e.i(115126),j=e.i(777513),w=e.i(594301),I=e.i(184696),M=e.i(824451),_=e.i(38461),$=e.i(877341),C=e.i(827010);let A=e=>{let{hideFilters:a={},defaultFilters:r={},filters:s,setFilters:l}=e,o=(0,d.f)("(max-width: 600px)"),[u,c]=(0,i.useState)(""),[p,{loading:f,data:{items:m}={items:[]}}]=(0,$.f)(C.U,{variables:{where:{name:{_ilike:""!==u?`%${u}%`:null},type:{_eq:"supplier"}}}}),h=(0,i.useCallback)(e=>e?.reduce((e,t)=>{let i=_.f.find(e=>e.value===t);return i?[...e,{value:i.value,label:i.label}]:e},[]),[]);return(0,t.jsxs)(n.f,{direction:"row",spacing:1,children:[!a.status&&(0,t.jsx)(M.f,{multiple:!0,limitTags:1,variant:"standard",color:"secondary",label:"Select status",value:h(s.status)||[],sx:k.selector(o),onChange:(e,t)=>{t.length?l(e=>({...e,status:[...t.map(e=>e.value)]})):l(e=>({...e,status:r.status}))},options:_.f}),!a.supplier&&(0,t.jsx)(M.f,{variant:"standard",color:"secondary",label:"Select supplier",value:s.supplier,sx:k.selector(o),onSearchChange:c,onChange:(e,t)=>{t?.value&&t?.label?l(e=>({...e,supplier:t})):l(e=>({...e,supplier:r.supplier}))},loading:f,onOpen:()=>p(),options:m})]})},k={selector:e=>({width:e?"100%":"300px"})};var D=e.i(159080),V=e.i(315560);let T=D.f`
  query WorkOrdersListWithCompliance($complianceId: Int!, $supplierId: Int, $status: [String]) {
    jobs: Job(
      where: {
        Compliance: { id: { _eq: $complianceId } }
        status: { _in: $status, _neq: "canceled" }
        _or: [
          { supplierId: { _eq: $supplierId } }
          { SupplierOffers: { accountId: { _eq: $supplierId } }, status: { _eq: "offered" } }
        ]
      }
      order_by: { id: asc }
    ) {
      id
      number
      status
      description
      supplier: Supplier {
        id
        name
      }
    }
  }
`,O=D.f`
  query WorkOrdersListWithSchedule(
    $jobScheduleId: Int!
    $supplierId: Int
    $status: [String]
    $startDate: timestamptz
    $endDate: timestamptz
    $excludedStatuses: [String!]! = ["canceled"]
  ) {
    jobs: Job(
      where: {
        jobScheduleId: { _eq: $jobScheduleId }
        status: { _in: $status, _nin: $excludedStatuses }
        timingStart: { _gte: $startDate, _lte: $endDate }
        _or: [
          { supplierId: { _eq: $supplierId } }
          { SupplierOffers: { accountId: { _eq: $supplierId } }, status: { _eq: "offered" } }
        ]
      }
      order_by: { id: asc }
    ) {
      id
      number
      status
      description
      supplier: Supplier {
        id
        name
      }
    }
  }
`,F=D.f`
  ${V.P}
  query GetJobFromWorkOrdersListWithStepperAdmin($jobId: Int!) {
    job: Job_by_pk(id: $jobId) {
      id
      status
      type
      description
      timingStatus
      correctStart
      correctEnd
      timingStart
      timingEnd
      scheduledAt
      number
      amountOutstanding
      invoicedToDate
      reconciledAmount
      amountToBeInvoiced
      amountOutstandingSupplier
      invoicedToDateSupplier
      reconciledAmountSupplier
      amountToBeInvoicedSupplier
      customerVatTotal: customerFinances(path: "amountInfo.vatTotal")
      arrivalAnytime: meta(path: "arrivalAnytime")
      supplier: Supplier {
        id
        name
      }
      supplierUser: SupplierUser {
        id
        fullName
      }
      ...JobOperativesFields
      supplierOffers: SupplierOffers {
        id
        status
      }
      compliance: Compliance {
        id
      }
      timings: JobTimings(order_by: { id: desc }) {
        id
        status
        notes
        meta
        quoteId
        createdAt
        user: User {
          id
          fullName
        }
      }
    }
  }
`,L=D.f`
  query GetJobFromWorkOrdersListWithStepperCustomer($jobId: Int!) {
    job: Job_by_pk(id: $jobId) {
      id
      status
      type
      description
      timingStatus
      correctStart
      correctEnd
      timingStart
      timingEnd
      scheduledAt
      number
      amountOutstanding
      invoicedToDate
      reconciledAmount
      amountToBeInvoiced
      arrivalAnytime: clientMeta(path: "arrivalAnytime")
      supplier: Supplier {
        id
        name
      }
      supplierUser: SupplierUser {
        id
        fullName
      }
      supplierOffers: SupplierOffers {
        id
        status
      }
      compliance: Compliance {
        id
      }
      timings: JobTimings(order_by: { id: desc }) {
        id
        status
        notes
        quoteId
        createdAt
        user: User {
          id
          fullName
        }
      }
    }
  }
`,U=D.f`
  ${V.P}
  query GetJobFromWorkOrdersListWithStepperSupplier($jobId: Int!) {
    job: Job_by_pk(id: $jobId) {
      id
      status
      type
      description
      timingStatus
      correctStart
      correctEnd
      timingStart
      timingEnd
      scheduledAt
      number
      amountOutstandingSupplier
      invoicedToDateSupplier
      reconciledAmountSupplier
      amountToBeInvoicedSupplier
      arrivalAnytime: clientMeta(path: "arrivalAnytime")
      supplier: Supplier {
        id
        name
      }
      supplierUser: SupplierUser {
        id
        fullName
      }
      ...JobOperativesFields
      supplierOffers: SupplierOffers {
        id
        status
      }
      compliance: Compliance {
        id
      }
      timings: JobTimings(order_by: { id: desc }) {
        id
        status
        notes
        quoteId
        createdAt
        user: User {
          id
          fullName
        }
      }
    }
  }
`;var q=e.i(58945);let N={marginBottom:"10px"},P={fontWeight:"300"},J={fontWeight:"300"},H={borderTop:"0px",boxShadow:"none"};e.s(["f",0,e=>{let{type:M,jobScheduleId:_,complianceId:$,defaultFilters:C={},startDate:k,endDate:D,showCanceled:V,onClose:E,hideFilters:R}=e,{hasRole:Y,user:W}=(0,w.f)(),z=Y("supplier"),G=Y("customer"),B=Y("tenant"),[K,Q]=(0,i.useState)(null),[Z,X]=(0,i.useState)(C),ee=(0,d.f)("(max-width: 600px)"),{query:et,variables:ei}=(e=>{let{type:t,jobScheduleId:i,complianceId:a,startDate:r,endDate:n,showCanceled:s,filters:l}=e;switch(t){case"Compliance":return{query:T,variables:{complianceId:a,supplierId:l.supplier?.value,status:!l.status||l.status?.includes?.("all")?null:l.status}};case"JobSchedule":return{query:O,variables:{jobScheduleId:i,supplierId:l.supplier?.value,status:!l.status||l.status?.includes?.("all")?null:l.status,startDate:r,endDate:n,excludedStatuses:s?[]:["canceled"]}}}})({type:M,jobScheduleId:_,complianceId:$,startDate:k,endDate:D,showCanceled:V,filters:Z}),{data:{jobs:ea}={jobs:[]},loading:er}=(0,a.t)(et,{variables:ei}),en=(e=>{switch(e){case"admin":return F;case"customer":case"tenant":return L;case"supplier":return U;default:return null}})(W.accountType),{data:{job:es}={job:null},loading:el}=(0,a.t)(en,{skip:!K||!en,variables:{jobId:K?.id}}),eo=ea.length;return er?(0,t.jsx)(n.f,{height:"100%",justifyContent:"center",alignItems:"center",children:(0,t.jsx)(p.f,{color:"secondary"})}):(0,t.jsxs)(n.f,{children:[(0,t.jsxs)(n.f,{direction:ee?"column":"row",alignItems:ee?"space-between":"flex-end",spacing:1,children:[(0,t.jsx)(A,{hideFilters:R,defaultFilters:C,filters:Z,setFilters:X}),(0,t.jsxs)(s.f,{typography:"subtitle2",sx:J,mt:2*!!ee,children:["Item has ",eo," scheduled jobs"]})]}),ea?.length?(0,t.jsxs)(r.f,{container:!0,mt:3,children:[(0,t.jsx)(r.f,{item:!0,xs:12,md:5,lg:5,sx:{height:ee?"auto":"750px",padding:"15px 10px",overflow:"scroll"},children:(0,t.jsx)(n.f,{rowGap:2,children:ea?.map(e=>(0,t.jsx)(y.f,{id:e.id,number:e.number,status:e.status,description:e.description,supplierId:e.supplier?.id,supplierName:e.supplier?.name,onSelectJob:Q,selected:K?.id===e.id,onClose:E}))})}),(0,t.jsx)(r.f,{item:!0,xs:12,md:6,lg:6,ml:3,children:K&&!el&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(n.f,{sx:N,spacing:1,children:[(0,t.jsx)(g.f,{href:`/dashboard/issues/view?id=${K?.number}`,children:(0,t.jsx)(f.f,{color:(0,I.M)(es?.status),variant:"contained",size:"small",endIcon:(0,t.jsx)(m.default,{}),children:es?.number})}),(0,t.jsxs)(n.f,{children:[(0,t.jsx)(s.f,{typography:"subtitle2",sx:P,children:"Description"}),(0,t.jsx)(v.f,{maxLength:40,sx:{wordBreak:"break-all"},children:es?.description})]}),!G&&!B&&(0,t.jsxs)(n.f,{children:[(0,t.jsx)(s.f,{typography:"subtitle2",sx:P,children:"Supplier"}),(0,t.jsx)(s.f,{typography:"subtitle2",children:(0,t.jsx)(g.f,{color:"secondary",href:`/dashboard/suppliers/view?id=${es?.supplier?.id}`,noWrap:!es?.supplier?.id||z,sx:{fontSize:"12px"},children:es?.supplier?.name||"-"})})]}),(0,t.jsxs)(n.f,{children:[(0,t.jsx)(s.f,{typography:"subtitle2",sx:P,children:"Scheduled start"}),(0,t.jsx)(s.f,{typography:"subtitle2",children:es?.timingStart?(0,h.default)(es?.timingStart).format("D MMM YYYY HH:mm"):"-"})]}),(0,t.jsxs)(n.f,{children:[(0,t.jsx)(s.f,{typography:"subtitle2",sx:P,children:"Scheduled End"}),(0,t.jsx)(s.f,{typography:"subtitle2",children:es?.timingEnd?(0,h.default)(es?.timingEnd).format("D MMM YYYY HH:mm"):"-"})]}),(0,t.jsxs)(n.f,{children:[(0,t.jsx)(s.f,{typography:"subtitle2",sx:P,children:"Supplier arrival"}),(0,t.jsx)(s.f,{typography:"subtitle2",children:es?.scheduledAt?`${(0,h.default)(es?.scheduledAt).format("D MMM YYYY")} ${es?.arrivalAnytime?"(anytime)":""}`:"-"})]})]}),(0,t.jsxs)(l.f,{sx:H,expanded:!0,children:[(0,t.jsx)(o.f,{children:(0,t.jsxs)(n.f,{direction:"row",spacing:3,children:[(0,t.jsx)(s.f,{variant:"h6",children:"Workflow"}),(0,t.jsx)(x.f,{value:es?.status})]})}),(0,t.jsx)(u.f,{children:(0,t.jsx)(S.f,{steps:(0,j.f)({supplier:es?.supplier,supplierUser:es?.supplierUser,timings:es?.timings,timingStatus:es?.timingStatus,correctStart:es?.correctStart,correctEnd:es?.correctEnd,scheduledAt:es?.scheduledAt,arrivalAnytime:es?.arrivalAnytime,compliance:es?.compliance,supplierOffers:es?.supplierOffers,amountOutstanding:es?.amountOutstanding,reconciledAmount:es?.reconciledAmount,amountOutstandingSupplier:es?.amountOutstandingSupplier,reconciledAmountSupplier:es?.reconciledAmountSupplier,additionalOperatives:(0,q.a)(es),supplierUserId:es?.supplierUserId})})})]})]})})]}):(0,t.jsx)(c.f,{sx:{height:"calc(100vh - 180px)",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,t.jsx)(b.f,{imageSrc:"/static/icons/no_locations_found.svg",title:"No PPM jobs found",subtitleFirstLine:"Jobs for applied filters was not found or wasn`t created",subtitleSecondLine:"Please click Create jobs on PPM item or amend filters"})})]})}],173575)},874711,e=>{"use strict";var t=e.i(191788);e.s(["f",0,()=>{let e=(0,t.useRef)(null),i=(0,t.useCallback)(()=>{e.current&&(clearTimeout(e.current),e.current=null)},[]),a=(0,t.useCallback)((t,a)=>{i(),e.current=setTimeout(t,a)},[i]);return(0,t.useEffect)(()=>()=>{i()},[i]),{setTimeout:a,clearTimeout:i}}])},591003,e=>{"use strict";var t=e.i(391398),i=e.i(691567),a=e.i(738251),r=e.i(89029),n=e.i(191788),s=e.i(377198);let l={x:0,y:0},o=()=>{},u=e=>{let{filename:i,initialCoordinates:u=l,color:c="warning",editable:d=!1,showMarker:p=!0,handleChangeCoordinates:f=o}=e,m=(0,n.useRef)(null),h=(0,n.useRef)(null),[g,v]=(0,n.useState)(u),b=(0,s.f)(i);return(0,n.useEffect)(()=>{v(u)},[u]),(0,t.jsx)(a.f,{sx:{position:"relative"},children:b&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(a.f,{ref:h,component:"img",src:b,sx:{width:"100%"},onClick:e=>{if(!d)return;let{clientHeight:t,clientWidth:i}=m.current,{clientHeight:a,clientWidth:r}=h.current,n={x:(e.nativeEvent.offsetX-i/2)*100/r,y:(e.nativeEvent.offsetY-t)*100/a};v(n),f(n)}}),p&&(0,t.jsx)(r.default,{ref:m,color:c,sx:{position:"absolute",width:"8%",height:"auto",top:`${g.y}%`,left:`${g.x}%`}})]})})};u.propTypes={filename:i.default.string.isRequired,initialCoordinates:i.default.shape({x:i.default.number.isRequired,y:i.default.number.isRequired}),color:i.default.string,editable:i.default.bool,showMarker:i.default.bool,handleChangeCoordinates:i.default.func},e.s(["f",0,u])},648065,e=>{"use strict";e.s(["f",0,e=>{let t=null,i=[...e||[]].sort((e,t)=>Number(e.id)-Number(t.id));for(let e=i.length-1;e>=0;e--){let a=i[e]?.status;if(a&&["onHold","resumed","paused","continued","onMyWayPaused","onMyWayResumed"].includes(a)){t=a;break}}return t}])},44165,e=>{"use strict";e.s(["$",0,(e,t)=>{let i=t?.slice()?.sort((e,t)=>t.id-e.id);return i?.find(t=>t.status===`${e}ThresholdApproval`)},"B",0,(e,t)=>{let i=t?.slice()?.sort((e,t)=>t.id-e.id);if(Array.isArray(e)){let t;return e.forEach(e=>{t=i?.find(t=>t.status===`${e}ThresholdApproved`)||t}),t}return i?.find(t=>t.status===`${e}ThresholdApproved`)},"n",0,(e,t)=>{let i=t?.slice()?.sort((e,t)=>t.id-e.id);return i?.find(t=>t.status===`${e}ThresholdRejected`)},"t",0,(e,t,i)=>{let a=t?.slice()?.sort((e,t)=>t.id-e.id);return a?.find(t=>t.status===`${e}QuoteThresholdApproval`&&i===t.quoteId)},"D",0,(e,t,i)=>{let a=t?.slice()?.sort((e,t)=>t.id-e.id);return a?.find(t=>t.status===`${e}QuoteThresholdApproved`&&i===t.quoteId)},"k",0,(e,t,i)=>{let a=t?.slice()?.sort((e,t)=>t.id-e.id);return a?.find(t=>t.status===`${e}QuoteThresholdRejected`&&i===t.quoteId)}])},637129,e=>{"use strict";var t=e.i(191788),i=e.i(159080),a=e.i(776204),r=e.i(432171),n=e.i(498681);let s=i.f`
  query GetAccountUserFilters($accountUserId: Int!) {
    accountUser: Account_User_by_pk(id: $accountUserId) {
      filters
    }
  }
`,l=i.f`
  mutation SetAccountUserFilters($accountUserId: Int!, $filters: jsonb) {
    update_Account_User_by_pk(pk_columns: { id: $accountUserId }, _append: { filters: $filters }) {
      id
    }
  }
`;e.s(["f",0,function(e,i){let o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"sessionStorage",{user:u}=(0,n.f)(),[c,d]=(0,t.useState)(()=>{try{switch(o){case"network":case"state":return i;case"sessionStorage":return JSON.parse(window.sessionStorage.getItem(e))||i}}catch(e){return i}});(0,r.t)(s,{variables:{accountUserId:u?.accountUserId},skip:"network"!==o,onCompleted:t=>{let{accountUser:a}=t;a&&d(a.filters[e]||i)}});let[p]=(0,a.f)(l);return[c,t=>{try{let i=t instanceof Function?t(c):t;switch(d(i),o){case"network":p({variables:{accountUserId:u?.accountUserId,filters:{[e]:i}}});break;case"sessionStorage":window.sessionStorage.setItem(e,JSON.stringify(i))}}catch(e){}}]}])},38461,e=>{"use strict";e.s(["f",0,[{label:"All jobs",value:"all"},{label:"Raised jobs",value:"raised"},{label:"Offered jobs",value:"offered"},{label:"Accepted jobs",value:"accepted"},{label:"In progress jobs",value:"inProgress"},{label:"Completed jobs",value:"completed"},{label:"Report sent jobs",value:"reportSent"},{label:"Follow on jobs",value:"followOn"}]])},148648,e=>{"use strict";let t=function(e){let t=!(arguments.length>1)||void 0===arguments[1]||arguments[1];if(0===e.length)return t?"Complete the required custom fields before submitting.":"Some required custom fields are not completed.";let i=e.length>1?"s":"",a=e.join("; ");return t?`Complete the required custom field${i}: ${a}.`:`Required custom field${i} not completed: ${a}.`},i=e=>`Correct the custom field${e.length>1?"s":""}: ${e.join("; ")}.`;e.s(["f",0,"Custom fields are still loading — please try again in a moment.","r",0,function(e){let a=!(arguments.length>1)||void 0===arguments[1]||arguments[1],{missingRequiredFieldNames:r,invalidFieldNames:n}=e;if(0===n.length)return t(r,a);let s=i(n);return r.length>0?`${t(r,a)} ${s}`:s},"A",0,i])},931463,e=>{"use strict";var t=e.i(391398),i=e.i(191788),a=e.i(886779),r=e.i(356119),n=e.i(122989),s=e.i(591003),l=e.i(432171),o=e.i(195952),u=e.i(594301);e.s(["f",0,e=>{let{asset:c,assetsMap:d=[],assetsMetaData:p,locationItems:f,setAssetsMap:m}=e,{user:h}=(0,u.f)(),[g,v]=(0,i.useState)(d.find(e=>e.id===c.value)?.map||"location"),b=(0,i.useMemo)(()=>p.find(e=>e.id===c.value),[p,c.value]),{data:{items:y}={items:[]}}=(0,l.t)(o.J,{variables:{adminId:h.adminId,entityId:b?.sublocationId,entity:"Sublocation",category:"sublocationFloorplan",type:"image"},skip:!b?.sublocationId||!h?.adminId}),x=(0,i.useMemo)(()=>"location"===g?f:"sublocation"===g?y:[],[g,f,y]),S=(0,i.useMemo)(()=>x?.[0]?.item?.filename,[x]),j=!!S,w=!!b?.sublocationId,I=(0,i.useMemo)(()=>b?.meta?.coordinates?.[g],[b,g]),M=(0,i.useCallback)(e=>{let t=d.find(e=>e.id===c.value);t?m(d.map(i=>i.id===t.id?{...i,map:e}:i)):m([...d,{id:c.value,map:e}])},[c.value,d,m]),_=(0,i.useMemo)(()=>[{label:"Location",value:"location"},...b?.sublocationId?[{label:"Sublocation",value:"sublocation"}]:[]],[b]);return(0,t.jsxs)(a.f,{gap:2,children:[g&&w&&(0,t.jsx)(n.f,{value:g,label:"Map",onChange:e=>{v(e.target.value),M(e.target.value)},onClick:e=>e.stopPropagation(),options:_,fullWidth:!0,variant:"standard",color:"secondary"}),(0,t.jsx)(a.f,{children:j?(0,t.jsx)(s.f,{editable:!1,filename:S,initialCoordinates:I}):(0,t.jsxs)(r.f,{color:"#626262",children:["No map exists for this ","sublocation"===g?"sublocation":"location"]})})]})}])},320306,e=>{"use strict";var t=e.i(391398),i=e.i(115871),a=e.i(122989),r=e.i(813843),n=e.i(591003);e.s(["f",0,e=>{let{selectedMap:s,sublocationId:l,setSelectedMap:o,hasMap:u,filename:c,handleChangeCoordinates:d,initialCoordinates:p}=e;return(0,t.jsxs)(r.f,{spacing:2,children:[s&&l&&(0,t.jsx)(a.f,{label:"Map",value:s,onChange:e=>o(e.target.value),onClick:e=>e.stopPropagation(),options:[{label:"Location",value:"location"},{label:"Sublocation",value:"sublocation"}],fullWidth:!0,variant:"standard",color:"secondary"}),(0,t.jsx)(r.f,{children:u?(0,t.jsx)(n.f,{editable:!0,filename:c,initialCoordinates:p,handleChangeCoordinates:d},s):(0,t.jsxs)(i.f,{color:"#626262",children:["No map exists for this ",s]})})]})}])},977982,e=>{"use strict";var t=e.i(191788),i=e.i(874711);e.s(["f",0,function(){let{initialCoordinates:e={location:{x:0,y:0},sublocation:{x:0,y:0}},initialAssetsMap:a=[],initialJobMap:r,onCoordinatesChange:n,onAssetsMapChange:s,setValue:l,debounceDelay:o=1e3}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},[u,c]=(0,t.useState)(e),[d,p]=(0,t.useState)(r||"location"),[f,m]=(0,t.useState)(a),{setTimeout:h,clearTimeout:g}=(0,i.f)(),v=(0,t.useCallback)((e,t)=>e?.x===t?.x&&e?.y===t?.y,[]),b=(0,t.useCallback)(e=>{g(),h(()=>{if("location"!==d||v(e,u.location)){if("sublocation"===d&&!v(e,u.sublocation)){let t={...u,sublocation:e};c(t),n?.(t),l&&(l("jobMap",{coordinates:t,map:d},{shouldDirty:!0}),l("assetsMap",{assets:f},{shouldDirty:!0}))}}else{let t={...u,location:e};c(t),n?.(t),l&&(l("jobMap",{coordinates:t,map:d},{shouldDirty:!0}),l("assetsMap",{assets:f},{shouldDirty:!0}))}},o)},[d,u,v,n,o,h,g,l,f]),y=(0,t.useCallback)(e=>{p(e),l&&(l("jobMap",{coordinates:u,map:e},{shouldDirty:!0}),l("assetsMap",{assets:f},{shouldDirty:!0}))},[l,f,u]),x=(0,t.useCallback)(e=>{c(t=>{let i={...t,...e};return l&&(l("jobMap",{coordinates:i,map:d},{shouldDirty:!0}),l("assetsMap",{assets:f},{shouldDirty:!0})),i})},[l,d,f]),S=(0,t.useCallback)(e=>{m(t=>{let i=[...t.filter(t=>e.some(e=>e.value===t.id)),...e.filter(e=>!t.some(t=>t.id===e.value)).map(e=>({id:e.value,map:"location"}))];return s?.(i),l&&(l("jobMap",{coordinates:u,map:d},{shouldDirty:!0}),l("assetsMap",{assets:i},{shouldDirty:!0})),i})},[s,l,d,u]),j=(0,t.useCallback)(e=>{m(e),s?.(e),l&&(l("jobMap",{coordinates:u,map:d},{shouldDirty:!0}),l("assetsMap",{assets:e},{shouldDirty:!0}))},[s,l,d,u]);return{coordinates:u,selectedMap:d,assetsMap:f,setSelectedMap:y,handleChangeCoordinates:b,updateCoordinates:x,setAssetsMap:j,handleChangeAssets:S}}])},364797,e=>{"use strict";var t=e.i(191788),i=e.i(432171),a=e.i(195952),r=e.i(594301);e.s(["f",0,e=>{let{locationId:n,sublocationId:s,assetIds:l=[],selectedMap:o}=e,{user:u}=(0,r.f)(),{data:{items:c}={items:[]}}=(0,i.t)(a.J,{variables:{adminId:u.adminId,entityId:n,entity:"Location",category:"locationFloorplan",type:"image"},skip:!n}),{data:{items:d}={items:[]}}=(0,i.t)(a.J,{variables:{adminId:u.adminId,entityId:s,entity:"Sublocation",category:"sublocationFloorplan",type:"image"},skip:!s}),{data:{assets:p}={assets:[]}}=(0,i.t)(a.q,{variables:{ids:l},skip:!l.length}),f=(0,t.useMemo)(()=>"location"===o?c:"sublocation"===o?d:[],[o,c,d]),m=(0,t.useMemo)(()=>f?.[0]?.item?.filename,[f]);return{locationItems:c,sublocationItems:d,assetsMetaData:p,selectedItems:f,imageName:m,hasMap:!!m,filename:m}}])},315560,e=>{"use strict";var t=e.i(159080);let i=t.f`
  fragment JobOperativesFields on Job {
    jobOperatives: JobOperatives(order_by: { id: asc }) {
      userId
      user: User {
        id
        fullName
      }
    }
  }
`,a=t.f`
  ${i}
  query GetJobOperatives($jobId: Int!) {
    job: Job_by_pk(id: $jobId) {
      id
      supplierUserId
      supplierUser: SupplierUser {
        id
        fullName
      }
      ...JobOperativesFields
    }
  }
`;e.s(["Q",0,a,"P",0,i])},58945,e=>{"use strict";let t=[],i=[],a=e=>e.supplierUserId??e.supplierUser?.id,r=e=>{if(!e?.jobOperatives?.length)return i;let t=a(e),r=e.jobOperatives.map(e=>({id:e.userId,name:e.user?.fullName})).filter(e=>e.id!==t);return r.length?r:i};e.s(["Z",0,i,"P",0,[],"v",0,"Warning: This work order has multiple engineers attached. Please adjust the finances accordingly before invoicing.","G",0,e=>e.map(e=>e.name||`User #${e.id}`).join(", "),"a",0,r,"F",0,a,"T",0,function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:r(e);return!!a(e)&&t.length>0},"K",0,(e,i,a)=>!Number.isFinite(i)||e.some(e=>e.value===i)?e:[{value:i,label:((e,i)=>{if(i.supplierUser?.id===e&&i.supplierUser.fullName)return i.supplierUser.fullName;let a=(i.jobOperatives??t).find(t=>t.userId===e);return a?.user?.fullName||`Operative #${e}`})(i,a)},...e]])},942446,e=>{"use strict";e.s(["f",0,(e,t)=>{if(Array.isArray(t)){let i=null;return t.forEach(t=>{let a=e?.timings?.find(e=>e.status===t);i=a?.createdAt||i}),i}let i=e?.timings?.find(e=>e.status===t);return i?.createdAt||null}])},199525,e=>{"use strict";e.s(["f",0,(e,t)=>{if(Array.isArray(t)){let i=null;return t.forEach(t=>{let a=e?.timings?.find(e=>e.status===t);i=a?.user?.fullName||i}),i}let i=e?.timings?.find(e=>e.status===t);return i?.user?.fullName||null}])},118618,(e,t,i)=>{"use strict";var a=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=a(e.r(421506)),n=e.r(391398);i.default=(0,r.default)((0,n.jsx)("path",{d:"M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 16H5V10h14zm0-12H5V6h14zM9 14H7v-2h2zm4 0h-2v-2h2zm4 0h-2v-2h2zm-8 4H7v-2h2zm4 0h-2v-2h2zm4 0h-2v-2h2z"}),"CalendarMonthOutlined")},936333,(e,t,i)=>{"use strict";var a=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=a(e.r(421506)),n=e.r(391398);i.default=(0,r.default)((0,n.jsx)("path",{d:"M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z"}),"ContentCopy")},427748,(e,t,i)=>{"use strict";var a=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=a(e.r(421506)),n=e.r(391398);i.default=(0,r.default)((0,n.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"}),"LanguageRounded")},110579,(e,t,i)=>{"use strict";var a=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=a(e.r(421506)),n=e.r(391398);i.default=(0,r.default)((0,n.jsx)("path",{d:"M17 7h-3c-.55 0-1 .45-1 1s.45 1 1 1h3c1.65 0 3 1.35 3 3s-1.35 3-3 3h-3c-.55 0-1 .45-1 1s.45 1 1 1h3c2.76 0 5-2.24 5-5s-2.24-5-5-5m-9 5c0 .55.45 1 1 1h6c.55 0 1-.45 1-1s-.45-1-1-1H9c-.55 0-1 .45-1 1m2 3H7c-1.65 0-3-1.35-3-3s1.35-3 3-3h3c.55 0 1-.45 1-1s-.45-1-1-1H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h3c.55 0 1-.45 1-1s-.45-1-1-1"}),"LinkRounded")},757436,(e,t,i)=>{"use strict";var a=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=a(e.r(421506)),n=e.r(391398);i.default=(0,r.default)((0,n.jsx)("path",{d:"M12 4C7 4 2.73 7.11 1 11.5 2.73 15.89 7 19 12 19s9.27-3.11 11-7.5C21.27 7.11 17 4 12 4m0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5m0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3"}),"VisibilityRounded")},409021,(e,t,i)=>{!function(i,a){if("function"==typeof define&&define.amd){let t;void 0!==(t=a(e.r(362537)))&&e.v(t)}else if(1)try{t.exports=a(e.r(362537))}catch(e){t.exports=a}i&&(i.momentDurationFormatSetup=i.moment?a(i.moment):a)}(e.e,function(e){var t=!1,i=!1,a=!1,r=!1,n="escape years months weeks days hours minutes seconds milliseconds general".split(" "),s=[{type:"seconds",targets:[{type:"minutes",value:60},{type:"hours",value:3600},{type:"days",value:86400},{type:"weeks",value:604800},{type:"months",value:2678400},{type:"years",value:31536e3}]},{type:"minutes",targets:[{type:"hours",value:60},{type:"days",value:1440},{type:"weeks",value:10080},{type:"months",value:44640},{type:"years",value:525600}]},{type:"hours",targets:[{type:"days",value:24},{type:"weeks",value:168},{type:"months",value:744},{type:"years",value:8760}]},{type:"days",targets:[{type:"weeks",value:7},{type:"months",value:31},{type:"years",value:365}]},{type:"months",targets:[{type:"years",value:12}]}];function l(e,t){return!(t.length>e.length)&&-1!==e.indexOf(t)}function o(e){for(var t="";e;)t+="0",e-=1;return t}function u(e,t){var i=e+"+"+v(I(t).sort(),function(e){return e+":"+t[e]}).join(",");return u.cache[i]||(u.cache[i]=Intl.NumberFormat(e,t)),u.cache[i]}function c(e,t,n){var s,l,d,p,f,m=t.useToLocaleString,h=t.useGrouping,g=h&&t.grouping.slice(),v=t.maximumSignificantDigits,b=t.minimumIntegerDigits||1,y=t.fractionDigits||0,x=t.groupingSeparator,S=t.decimalSeparator;if(m&&n){var j={minimumIntegerDigits:b,useGrouping:h};if(y&&(j.maximumFractionDigits=y,j.minimumFractionDigits=y),v&&e>0&&(j.maximumSignificantDigits=v),a){if(!r){var I=w({},t);I.useGrouping=!1,I.decimalSeparator=".",e=parseFloat(c(e,I),10)}return u(n,j).format(e)}if(!i){var I=w({},t);I.useGrouping=!1,I.decimalSeparator=".",e=parseFloat(c(e,I),10)}return e.toLocaleString(n,j)}var M=(s=v?e.toPrecision(v+1):e.toFixed(y+1)).split("e");p=M[1]||"",d=(M=M[0].split("."))[1]||"";var _=(l=M[0]||"").length,$=d.length,C=_+$,A=l+d;(v&&C===v+1||!v&&$===y+1)&&((A=function(e){for(var t=e.split("").reverse(),i=0,a=!0;a&&i<t.length;)i?"9"===t[i]?t[i]="0":(t[i]=(parseInt(t[i],10)+1).toString(),a=!1):(5>parseInt(t[i],10)&&(a=!1),t[i]="0"),i+=1;return a&&t.push("1"),t.reverse().join("")}(A)).length===C+1&&(_+=1),$&&(A=A.slice(0,-1)),l=A.slice(0,_),d=A.slice(_)),v&&(d=d.replace(/0*$/,""));var k=parseInt(p,10);k>0?d.length<=k?(d+=o(k-d.length),l+=d,d=""):(l+=d.slice(0,k),d=d.slice(k)):k<0&&(d=o(Math.abs(k)-l.length)+l+d,l="0"),!v&&((d=d.slice(0,y)).length<y&&(d+=o(y-d.length)),l.length<b&&(l=o(b-l.length)+l));var D="";if(h)for(M=l;M.length;)g.length&&(f=g.shift()),D&&(D=x+D),D=M.slice(-f)+D,M=M.slice(0,-f);else D=l;return d&&(D=D+S+d),D}function d(e,t){return e.label.length>t.label.length?-1:+(e.label.length<t.label.length)}u.cache={};var p={durationLabelsStandard:{S:"millisecond",SS:"milliseconds",s:"second",ss:"seconds",m:"minute",mm:"minutes",h:"hour",hh:"hours",d:"day",dd:"days",w:"week",ww:"weeks",M:"month",MM:"months",y:"year",yy:"years"},durationLabelsShort:{S:"msec",SS:"msecs",s:"sec",ss:"secs",m:"min",mm:"mins",h:"hr",hh:"hrs",d:"dy",dd:"dys",w:"wk",ww:"wks",M:"mo",MM:"mos",y:"yr",yy:"yrs"},durationTimeTemplates:{HMS:"h:mm:ss",HM:"h:mm",MS:"m:ss"},durationLabelTypes:[{type:"standard",string:"__"},{type:"short",string:"_"}],durationPluralKey:function(e,t,i){return 1===t&&null===i?e:e+e}};function f(e){return"[object Array]"===Object.prototype.toString.call(e)}function m(e){return"[object Object]"===Object.prototype.toString.call(e)}function h(e,t){var i,a=0,r=e&&e.length||0;for("function"!=typeof t&&(i=t,t=function(e){return e===i});a<r;){if(t(e[a]))return e[a];a+=1}}function g(e,t){var i=0,a=e.length;if(e&&a)for(;i<a;){if(!1===t(e[i],i))return;i+=1}}function v(e,t){var i=0,a=e.length,r=[];if(!e||!a)return r;for(;i<a;)r[i]=t(e[i],i),i+=1;return r}function b(e,t){return v(e,function(e){return e[t]})}function y(e){var t=[];return g(e,function(e){e&&t.push(e)}),t}function x(e){var t=[];return g(e,function(e){h(t,e)||t.push(e)}),t}function S(e,t){var i=[];return g(e,function(e){g(t,function(t){e===t&&i.push(e)})}),x(i)}function j(e,t){var i=[];return g(e,function(a,r){if(!t(a))return i=e.slice(r),!1}),i}function w(e,t){for(var i in t)t.hasOwnProperty(i)&&(e[i]=t[i]);return e}function I(e){var t=[];for(var i in e)e.hasOwnProperty(i)&&t.push(i);return t}function M(e,t){var i=0,a=e.length;if(!e||!a)return!1;for(;i<a;){if(!0===t(e[i],i))return!0;i+=1}return!1}function _(e){return"3.6"===e(3.55,"en",{useGrouping:!1,minimumIntegerDigits:1,minimumFractionDigits:1,maximumFractionDigits:1})}function $(e){var t=!0;return!!(t=(t=(t="1"===e(1,"en",{minimumIntegerDigits:1}))&&"01"===e(1,"en",{minimumIntegerDigits:2}))&&"001"===e(1,"en",{minimumIntegerDigits:3}))&&!!(t=(t=(t=(t=t&&"100"===e(99.99,"en",{maximumFractionDigits:0,minimumFractionDigits:0}))&&"100.0"===e(99.99,"en",{maximumFractionDigits:1,minimumFractionDigits:1}))&&"99.99"===e(99.99,"en",{maximumFractionDigits:2,minimumFractionDigits:2}))&&"99.990"===e(99.99,"en",{maximumFractionDigits:3,minimumFractionDigits:3}))&&!!(t=(t=(t=(t=(t=t&&"100"===e(99.99,"en",{maximumSignificantDigits:1}))&&"100"===e(99.99,"en",{maximumSignificantDigits:2}))&&"100"===e(99.99,"en",{maximumSignificantDigits:3}))&&"99.99"===e(99.99,"en",{maximumSignificantDigits:4}))&&"99.99"===e(99.99,"en",{maximumSignificantDigits:5}))&&!!(t=(t=t&&"1,000"===e(1e3,"en",{useGrouping:!0}))&&"1000"===e(1e3,"en",{useGrouping:!1}))}function C(){var e,t,i=[].slice.call(arguments),a={};if(g(i,function(e,i){if(!i){if(!f(e))throw"Expected array as the first argument to durationsFormat.";t=e}if("string"==typeof e||"function"==typeof e){a.template=e;return}if("number"==typeof e){a.precision=e;return}m(e)&&w(a,e)}),!t||!t.length)return[];a.returnMomentTypes=!0;var r=v(t,function(e){return e.format(a)}),s=S(n,x(b((e=[],g(r,function(t){e=e.concat(t)}),e),"type"))),l=a.largest;return l&&(s=s.slice(0,l)),a.returnMomentTypes=!1,a.outputTypes=s,v(t,function(e){return e.format(a)})}function A(){var i,r=[].slice.call(arguments),o=w({},this.format.defaults),u=this.asMilliseconds(),_=this.asMonths();"function"==typeof this.isValid&&!1===this.isValid()&&(u=0,_=0);var $=u<0,C=e.duration(Math.abs(u),"milliseconds"),A=e.duration(Math.abs(_),"months");g(r,function(e){if("string"==typeof e||"function"==typeof e){o.template=e;return}if("number"==typeof e){o.precision=e;return}m(e)&&w(o,e)});var k={years:"y",months:"M",weeks:"w",days:"d",hours:"h",minutes:"m",seconds:"s",milliseconds:"S"},D={escape:/\[(.+?)\]/,years:/\*?[Yy]+/,months:/\*?M+/,weeks:/\*?[Ww]+/,days:/\*?[Dd]+/,hours:/\*?[Hh]+/,minutes:/\*?m+/,seconds:/\*?s+/,milliseconds:/\*?S+/,general:/.+?/};o.types=n;var V=function(e){return h(n,function(t){return D[t].test(e)})},T=RegExp(v(n,function(e){return D[e].source}).join("|"),"g");o.duration=this;var O="function"==typeof o.template?o.template.apply(o):o.template,F=o.outputTypes,L=o.returnMomentTypes,U=o.largest,q=[];!F&&(f(o.stopTrim)&&(o.stopTrim=o.stopTrim.join("")),o.stopTrim&&g(o.stopTrim.match(T),function(e){var t=V(e);"escape"!==t&&"general"!==t&&q.push(t)}));var N=e.localeData();N||(N={}),g(I(p),function(e){if("function"==typeof p[e]){N[e]||(N[e]=p[e]);return}N["_"+e]||(N["_"+e]=p[e])}),g(I(N._durationTimeTemplates),function(e){O=O.replace("_"+e+"_",N._durationTimeTemplates[e])});var P=o.userLocale||e.locale(),J=o.useLeftUnits,H=o.usePlural,E=o.precision,R=o.forceLength,Y=o.useGrouping,W=o.trunc,z=o.useSignificantDigits&&E>0,G=z?o.precision:0,B=G,K=o.minValue,Q=!1,Z=o.maxValue,X=!1,ee=o.useToLocaleString,et=o.groupingSeparator,ei=o.decimalSeparator,ea=o.grouping;ee=ee&&(t||a);var er=o.trim;f(er)&&(er=er.join(" ")),null===er&&(U||Z||z)&&(er="all"),(null===er||!0===er||"left"===er||"right"===er)&&(er="large"),!1===er&&(er="");var en=function(e){return e.test(er)},es=/both/,el=/^all|[^sm]all/,eo=U>0||M([/large/,es,el],en),eu=M([/small/,es,el],en),ec=M([/mid/,el],en),ed=M([/final/,el],en),ep=v(O.match(T),function(e,t){var i=V(e);return"*"===e.slice(0,1)&&(e=e.slice(1),"escape"!==i&&"general"!==i&&q.push(i)),{index:t,length:e.length,text:"",token:"escape"===i?e.replace(D.escape,"$1"):e,type:"escape"===i||"general"===i?null:i}}),ef={index:0,length:0,token:"",text:"",type:null},em=[];J&&ep.reverse(),g(ep,function(e){if(e.type){(ef.type||ef.text)&&em.push(ef),ef=e;return}J?ef.text=e.token+ef.text:ef.text+=e.token}),(ef.type||ef.text)&&em.push(ef),J&&em.reverse();var eh=S(n,x(y(b(em,"type"))));if(!eh.length)return b(em,"text").join("");eh=v(eh,function(e,t){var i,a=t+1===eh.length,r=!t,n=Math.floor(i="years"===e||"months"===e?A.as(e):C.as(e)),s=i-n,l=h(em,function(t){return e===t.type});return r&&Z&&i>Z&&(X=!0),a&&K&&Math.abs(o.duration.as(e))<K&&(Q=!0),r&&null===R&&l.length>1&&(R=!0),C.subtract(n,e),A.subtract(n,e),{rawValue:i,wholeValue:n,decimalValue:a?s:0,isSmallest:a,isLargest:r,type:e,tokenLength:l.length}});var eg=W?Math.floor:Math.round,ev=function(e,t){var i=Math.pow(10,t);return eg(e*i)/i},eb=!1,ey=!1,ex=function(e,t){var i={useGrouping:Y,groupingSeparator:et,decimalSeparator:ei,grouping:ea,useToLocaleString:ee};return z&&(G<=0?(e.rawValue=0,e.wholeValue=0,e.decimalValue=0):(i.maximumSignificantDigits=G,e.significantDigits=G)),X&&!ey&&(e.isLargest?e.wholeValue=Z:e.wholeValue=0,e.decimalValue=0),Q&&!ey&&(e.isSmallest?e.wholeValue=K:e.wholeValue=0,e.decimalValue=0),e.isSmallest||e.significantDigits&&e.significantDigits-e.wholeValue.toString().length<=0?E<0?e.value=ev(e.wholeValue,E):0===E?e.value=eg(e.wholeValue+e.decimalValue):z?(W?e.value=ev(e.rawValue,G-e.wholeValue.toString().length):e.value=e.rawValue,e.wholeValue&&(G-=e.wholeValue.toString().length)):(i.fractionDigits=E,W?e.value=e.wholeValue+ev(e.decimalValue,E):e.value=e.wholeValue+e.decimalValue):z&&e.wholeValue?(e.value=Math.round(ev(e.wholeValue,e.significantDigits-e.wholeValue.toString().length)),G-=e.wholeValue.toString().length):e.value=e.wholeValue,e.tokenLength>1&&(R||eb)&&(i.minimumIntegerDigits=e.tokenLength,ey&&i.maximumSignificantDigits<e.tokenLength&&delete i.maximumSignificantDigits),!eb&&(e.value>0||""===er||h(q,e.type)||h(F,e.type))&&(eb=!0),e.formattedValue=c(e.value,i,P),i.useGrouping=!1,i.decimalSeparator=".",e.formattedValueEn=c(e.value,i,"en"),2===e.tokenLength&&"milliseconds"===e.type&&(e.formattedValueMS=c(e.value,{minimumIntegerDigits:3,useGrouping:!1},"en").slice(0,2)),e};if((eh=y(eh=v(eh,ex))).length>1){var eS=function(e){return h(eh,function(t){return t.type===e})};g(s,function(e){var t=eS(e.type);t&&g(e.targets,function(e){var i=eS(e.type);i&&parseInt(t.formattedValueEn,10)===e.value&&(t.rawValue=0,t.wholeValue=0,t.decimalValue=0,i.rawValue+=1,i.wholeValue+=1,i.decimalValue=0,i.formattedValueEn=i.wholeValue.toString(),ey=!0)})})}return(ey&&(eb=!1,G=B,eh=y(eh=v(eh,ex))),F&&!(X&&!o.trim))?eh=y(eh=v(eh,function(e){return h(F,function(t){return e.type===t})?e:null})):(eo&&(eh=j(eh,function(e){return!e.isSmallest&&!e.wholeValue&&!h(q,e.type)})),U&&eh.length&&(eh=eh.slice(0,U)),eu&&eh.length>1&&(i=eh,eh=j(i.slice().reverse(),function(e){return!e.wholeValue&&!h(q,e.type)&&!e.isLargest}).reverse()),ec&&(eh=y(eh=v(eh,function(e,t){return t>0&&t<eh.length-1&&!e.wholeValue?null:e}))),!ed||1!==eh.length||eh[0].wholeValue||!W&&eh[0].isSmallest&&eh[0].rawValue<K||(eh=[])),L?eh:(g(em,function(e){var t=k[e.type],i=h(eh,function(t){return t.type===e.type});if(t&&i){var a,r,n=i.formattedValueEn.split(".");n[0]=parseInt(n[0],10),n[1]?n[1]=parseFloat("0."+n[1],10):n[1]=null;var s=N.durationPluralKey(t,n[0],n[1]),o=(r=[],g(I(a=N),function(e){if("_durationLabels"===e.slice(0,15)){var i=e.slice(15).toLowerCase();g(I(a[e]),function(n){n.slice(0,1)===t&&r.push({type:i,key:n,label:a[e][n]})})}}),r),u=!1,c={};g(N._durationLabelTypes,function(t){var i=h(o,function(e){return e.type===t.type&&e.key===s});i&&(c[i.type]=i.label,l(e.text,t.string)&&(e.text=e.text.replace(t.string,i.label),u=!0))}),H&&!u&&(o.sort(d),g(o,function(t){return c[t.type]===t.label?!l(e.text,t.label)&&void 0:l(e.text,t.label)?(e.text=e.text.replace(t.label,c[t.type]),!1):void 0}))}}),(em=v(em,function(e){if(!e.type)return e.text;var t=h(eh,function(t){return t.type===e.type});if(!t)return"";var i="";return J&&(i+=e.text),($&&X||!$&&Q)&&(i+="< ",X=!1,Q=!1),($&&Q||!$&&X)&&(i+="> ",X=!1,Q=!1),$&&(t.value>0||""===er||h(q,t.type)||h(F,t.type))&&(i+="-",$=!1),"milliseconds"===e.type&&t.formattedValueMS?i+=t.formattedValueMS:i+=t.formattedValue,J||(i+=e.text),i})).join("").replace(/(,| |:|\.)*$/,"").replace(/^(,| |:|\.)*/,""))}function k(){var e=this.duration,t=function(t){return e._data[t]},i=h(this.types,t),a=function(e,t){for(var i=e.length;i-=1;)if(t(e[i]))return e[i]}(this.types,t);switch(i){case"milliseconds":return"S __";case"seconds":case"minutes":return"*_MS_";case"hours":return"_HMS_";case"days":if(i===a)return"d __";case"weeks":if(i===a)return"w __";return null===this.trim&&(this.trim="both"),"w __, d __, h __";case"months":if(i===a)return"M __";case"years":if(i===a)return"y __";return null===this.trim&&(this.trim="both"),"y __, M __, d __";default:return null===this.trim&&(this.trim="both"),"y __, d __, h __, m __, s __"}}function D(e){if(!e)throw"Moment Duration Format init cannot find moment instance.";e.duration.format=C,e.duration.fn.format=A,e.duration.fn.format.defaults={trim:null,stopTrim:null,largest:null,maxValue:null,minValue:null,precision:0,trunc:!1,forceLength:null,userLocale:null,usePlural:!0,useLeftUnits:!1,useGrouping:!0,useSignificantDigits:!1,template:k,useToLocaleString:!0,groupingSeparator:",",decimalSeparator:".",grouping:[3]},e.updateLocale("en",p)}var V=function(e,t,i){return e.toLocaleString(t,i)};i=(t=function(){try{0..toLocaleString("i")}catch(e){return"RangeError"===e.name}return!1}()&&$(V))&&_(V);var T=function(e,t,i){if("u">typeof window&&window&&window.Intl&&window.Intl.NumberFormat)return window.Intl.NumberFormat(t,i).format(e)};return r=(a=$(T))&&_(T),D(e),D})}]);