(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,864883,e=>{"use strict";var t=e.i(890350);let r=[{value:t.T.VERIFIED,label:"Verified",color:"success"},{value:t.T.UNVERIFIED,label:"Unverified",color:"danger"}];e.s(["f",0,r])},690374,e=>{"use strict";let t=(e,t)=>{let r=document.createElement("a");"string"==typeof r.download?(document.body.appendChild(r),r.download=t,r.href=e,r.click(),document.body.removeChild(r)):location.replace(e)};e.s(["h",0,(e,r)=>{let n=URL.createObjectURL(e);try{t(n,r)}finally{window.setTimeout(()=>URL.revokeObjectURL(n),1e3)}},"f",0,t])},938504,e=>{"use strict";let t=e=>String(e).padStart(2,"0");e.s(["f",0,function(e){let r=arguments.length>1&&void 0!==arguments[1]&&arguments[1],n=new Date(e),a=`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`;return r?`${a} ${t(n.getHours())}:${t(n.getMinutes())}`:a}])},162854,e=>{"use strict";var t=e.i(391398),r=e.i(432171),n=e.i(159080);let a=n.f`
  query GetFinance($accountId: Int!) {
    financial: Account_by_pk(id: $accountId) {
      name
      website
      contactUsers: Account_Users(where: { isContact: { _eq: true } }) {
        role
        position
        isContact
        lastSignInAt
        userId
        user: User {
          id
          name: nameFirst
          nameFirst
          nameLast
          phone
          status
          email
          createdAt
          fullName
          accounts: Account_Users {
            id
            role
            position
            isContact
            status
            account: Account {
              id
              name
              type
            }
          }
        }
      }
      bankAccounts: BankAccounts {
        id
        stripeId
        bank
        accountNumber
        routingNumber
        bic
        iban
        status
        default
        createdAt
        meta
      }
    }
  }
`;n.f`
  mutation AddPaymentReceipt($data: jsonb!) {
    addPaymentReceived(data: $data) {
      success
      data
    }
  }
`,n.f`
  mutation UpdateAccountEntry($id: Int!, $changes: AccountEntry_set_input!) {
    update_AccountEntry_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
      meta
      outstandingAmount
      balance
    }
  }
`,n.f`
  query GetAccoutEntrySumByAccounntInJob($jobId: Int!, $accountId: Int!) {
    accountEntryAggregate: AccountEntry_aggregate(
      where: { Invoices: { Job: { id: { _eq: $jobId } } }, accountId: { _eq: $accountId } }
    ) {
      aggregate {
        sum {
          outstandingAmount
        }
      }
    }
  }
`;var i=e.i(594301),o=e.i(411331),s=e.i(98926),l=e.i(422411),d=e.i(424894),c=e.i(426778),u=e.i(239189);let m=(0,c.t)().shape({rateType:(0,c.x)().oneOf(u.N).nullable(),serviceRateType:(0,c.x)().oneOf(u.e).when("rateType",{is:"serviceRate",then:e=>e.required("This field is required!"),otherwise:e=>e.nullable()}),serviceRateLabour:(0,c.H)().min(0).nullable().typeError("This field is required!").when("rateType",{is:"serviceRate",then:e=>e.required("This field is required!"),otherwise:e=>e.nullable()}).typeError("This field is required!"),serviceRateExpenses:(0,c.H)().min(0).nullable().typeError("This field is required!").when("rateType",{is:"serviceRate",then:e=>e.required("This field is required!"),otherwise:e=>e.nullable()}),arrangementFee:(0,c.H)().min(0).lessThan(100,"Rebate can`t be more than 99.99%").nullable().typeError("This field is required!").when("rateType",{is:"rebate",then:e=>e.required("This field is required!"),otherwise:e=>e.nullable()}),approvalThreshold:(0,c.H)().min(0).nullable().transform(e=>isNaN(e)?null:e),spendThreshold:(0,c.H)().min(0).nullable().transform(e=>isNaN(e)?null:e),invoiceDueDate:(0,c.H)().min(0).nullable().typeError("This field is required!")});var f=e.i(322135),h=e.i(720676),p=e.i(738251),g=e.i(514707),x=e.i(511667),b=e.i(21557),v=e.i(974261),y=e.i(520561),j=e.i(964770),I=e.i(140021),w=e.i(813843),C=e.i(115871),S=e.i(553875),_=e.i(76381),T=e.i(88152),$=e.i(4142),N=e.i(799083),k=e.i(471973),R=e.i(191788),q=e.i(577579);let A=e=>{let r,{accountId:n,meta:a,refetch:i,toggleShow:o}=e,c=(0,s.f)(),{recalcModal:u,showRecalcErrors:f}=(0,q.S)(),[h,g]=(0,R.useState)(!1),{errors:A,handleSubmit:W,watch:E,control:L}=(0,l.G)({defaultValues:(r=a||{},{approvalThreshold:r?.finance?.approvalThreshold,arrangementFee:r?.finance?.arrangementFee,serviceRateLabour:r?.finance?.serviceRateLabour,serviceRateExpenses:r?.finance?.serviceRateExpenses,spendThreshold:r?.finance?.spendThreshold,invoiceDueDate:r?.finance?.invoiceDueDate,rateType:r?.finance?.rateType,serviceRateType:r?.finance?.serviceRateType||void 0}),resolver:(0,d.yupResolver)(m)}),{show:F}=(0,b.f)(),[M,{isLoading:O}]=(0,x.f)("/account/customer/:customerId/finance",{queryKey:"customer-finance",method:"PUT",baseUrl:v.M,onError:e=>F({content:e.message,severity:"error"})}),V=async e=>{try{if(g(!0),!await M({pathParams:{customerId:n},body:{rateType:e.rateType??null,serviceRateType:e.serviceRateType??null,serviceRateLabour:e.serviceRateLabour??null,serviceRateExpenses:e.serviceRateExpenses??null,arrangementFee:e.arrangementFee??null,approvalThreshold:e.approvalThreshold??null,spendThreshold:e.spendThreshold??null,invoiceDueDate:e.invoiceDueDate??null}}))return;let t=await (0,y.L)({client:c,customerId:n,skipErrors:!0});await f({errors:t?.data?.calculateJobFinance?.data?.errors}),o(),i()}finally{g(!1)}},B=E("rateType");return(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:W(V),children:[u,(0,t.jsx)(S.f,{open:O||h,sx:{zIndex:1e5},children:(0,t.jsx)(T.f,{sx:{padding:4},children:(0,t.jsxs)(w.f,{direction:"column",alignItems:"center",children:[(0,t.jsx)(_.f,{color:"secondary"}),(0,t.jsx)(C.f,{variant:"h6",mt:2,fontWeight:500,children:"Please do not close this page."}),(0,t.jsx)(C.f,{variant:"h6",fontWeight:500,children:"We are recalculating your job's finances..."})]})})}),(0,t.jsx)(p.f,{children:(0,t.jsx)(l.e,{name:"rateType",control:L,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsxs)(w.f,{direction:"row",width:"100%",spacing:2,children:[[{label:"Service Rate",value:"serviceRate"},{label:"Rebate",value:"rebate"}].map(e=>(0,t.jsxs)(w.f,{direction:"row",alignItems:"center",children:[(0,t.jsx)($.f,{color:"secondary",checked:r===e.value,onChange:t=>n(t.target.checked?e.value:null)}),(0,t.jsx)(C.f,{variant:"body2",children:e.label})]})),A.rateType?.message&&(0,t.jsx)(k.f,{error:!0,children:A.rateType.message})]})}})}),"serviceRate"===B&&(0,t.jsxs)(p.f,{children:[(0,t.jsx)(l.e,{name:"serviceRateType",control:L,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsxs)(p.f,{children:[(0,t.jsx)(w.f,{direction:"row",width:"100%",spacing:5,children:[{value:"grossPercent",label:"% of Gross",tooltip:`This will calculate your service rate as a % of the customer invoice e.g.
                             if this is 5%, you will earn \xa35 on a \xa3100 customer invoice.`},{value:"costPlus",label:"Cost plus",tooltip:`Cost plus will add the percentage indicated to the supplier amount e.g.
                             if this is 5% on a \xa3100 supplier invoice, customer invoice will be \xa3105.`}].map(e=>(0,t.jsx)(D,{title:e.tooltip,children:(0,t.jsxs)(w.f,{direction:"row",alignItems:"center",children:[(0,t.jsx)(N.f,{checked:r===e.value,onChange:t=>n(t.target.checked?e.value:null),color:"secondary"}),(0,t.jsx)(C.f,{variant:"body2",children:e.label})]})},e.value))}),A.serviceRateType?.message&&(0,t.jsx)(k.f,{error:!0,children:A.serviceRateType.message})]})}}),(0,t.jsxs)(w.f,{marginBottom:3,children:[(0,t.jsx)(C.f,{sx:{...P.title,marginBottom:1},children:"Service Rate"}),(0,t.jsxs)(w.f,{width:"100%",marginBottom:3,children:[(0,t.jsx)(C.f,{sx:{...P.subtitle,marginBottom:1},children:"Labour:"}),(0,t.jsx)(l.e,{name:"serviceRateLabour",control:L,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(j.f,{leftLabel:(0,t.jsx)(I.default,{sx:{height:"18px"}}),rightLabel:"%",sx:{width:"100%"},type:"number",inputMode:"decimal",InputProps:{inputProps:{min:0,step:.01}},value:r,onChange:n,error:!!A.serviceRateLabour,helperText:A.serviceRateLabour?.message})}})]}),(0,t.jsxs)(w.f,{marginBottom:3,children:[(0,t.jsx)(C.f,{sx:{...P.subtitle,marginBottom:1},children:"Expenses and Materials:"}),(0,t.jsx)(l.e,{name:"serviceRateExpenses",control:L,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(j.f,{leftLabel:(0,t.jsx)(I.default,{sx:{height:"18px"}}),rightLabel:"%",sx:{width:"100%"},type:"number",inputMode:"decimal",InputProps:{inputProps:{min:0,step:.01}},value:r,onChange:n,error:!!A.serviceRateExpenses,helperText:A.serviceRateExpenses?.message})}})]})]})]}),"rebate"===B&&(0,t.jsxs)(w.f,{marginBottom:3,width:"100%",children:[(0,t.jsx)(C.f,{sx:{...P.subtitle,marginBottom:1},children:"Rebate:"}),(0,t.jsx)(l.e,{name:"arrangementFee",control:L,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(j.f,{leftLabel:(0,t.jsx)(I.default,{sx:{height:"18px"}}),rightLabel:"%",sx:{width:"100%"},type:"number",inputMode:"decimal",InputProps:{inputProps:{min:0,step:.01}},value:r,onChange:n,error:!!A.arrangementFee,helperText:A.arrangementFee?.message})}})]}),(0,t.jsxs)(w.f,{marginBottom:3,children:[(0,t.jsx)(C.f,{sx:{...P.subtitle,marginBottom:1},children:"Approval threshold:"}),(0,t.jsx)(l.e,{name:"approvalThreshold",control:L,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(j.f,{leftLabel:(0,t.jsx)(I.default,{sx:{height:"18px"}}),rightLabel:"Incl VAT",sx:{width:"100%"},type:"number",inputMode:"decimal",InputProps:{inputProps:{min:0,step:.01}},value:r,onChange:n,error:!!A.approvalThreshold,helperText:A.approvalThreshold?.message})}})]}),(0,t.jsxs)(w.f,{marginBottom:3,children:[(0,t.jsx)(C.f,{sx:{...P.subtitle,marginBottom:1},children:"Spend threshold:"}),(0,t.jsx)(l.e,{name:"spendThreshold",control:L,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(j.f,{leftLabel:(0,t.jsx)(I.default,{sx:{height:"18px"}}),rightLabel:"Incl VAT",sx:{width:"100%"},type:"number",inputMode:"decimal",InputProps:{inputProps:{min:0,step:.01}},value:r,onChange:n,error:!!A.spendThreshold,helperText:A.spendThreshold?.message})}})]}),(0,t.jsxs)(w.f,{marginBottom:3,children:[(0,t.jsx)(C.f,{sx:{...P.subtitle,marginBottom:1},children:"Invoice terms"}),(0,t.jsx)(l.e,{name:"invoiceDueDate",control:L,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(j.f,{rightLabel:"Days",sx:{width:"100%"},type:"number",InputProps:{inputProps:{min:0}},value:r,onChange:n,error:!!A.invoiceDueDate,helperText:A.invoiceDueDate?.message})}})]})]})},P={title:{fontSize:"20px",fontWeight:300,marginBottom:"15px",color:"gray"},subtitle:{fontSize:"14px",lineHeight:"24px",marginBottom:"10px",fontWeight:300,color:"gray"}},D=(0,g.f)(e=>{let{className:r,...n}=e;return(0,t.jsx)(f.f,{...n,classes:{popper:r}})})(e=>{let{theme:t}=e;return{[`& .${h.f.tooltip}`]:{backgroundColor:t?.palette.dark.main,boxShadow:t?.shadows[1],fontSize:13}}});var W=e.i(877341),E=e.i(824451);e.i(827010);var L=e.i(851123);let F=(0,c.t)().shape({creditLimit:(0,c.H)().nullable().transform((e,t)=>""===t?null:e),creditRating:(0,c.t)().shape({value:(0,c.x)().required("Please select a credit rating"),label:(0,c.x)()}).nullable().transform((e,t)=>t&&t.value&&t.label?e:null)}),M=e=>{let{accountId:r,meta:n,refetch:a,toggleShow:i}=e,[o,s]=(0,R.useState)(""),c={...n?.finance},{control:u,handleSubmit:m}=(0,l.G)({defaultValues:{creditLimit:c?.creditLimit||0,creditRating:c?.creditRating},resolver:(0,d.yupResolver)(F)}),{show:f}=(0,b.f)(),[h]=(0,x.f)("/account/customer/:customerId/credit",{queryKey:"customer-credit",method:"PUT",baseUrl:v.M,onError:e=>f({content:e.message,severity:"error"})}),p=async e=>{await h({pathParams:{customerId:r},body:(e=>{let{creditLimit:t,creditRating:r}=e;return{creditLimit:Number(t),creditRating:r?{label:r.label,value:String(r.value)}:null}})(e)})&&(a(),i())},[g,{loading:y,data:{items:S}={items:[]}}]=(0,W.f)(L.A,{variables:{where:{type:{_eq:"creditRating"},status:{_eq:"active"},name:{_ilike:""!==o?`%${o}%`:null}},type:"creditRating",offset:0,orderBy:{name:"asc"}}});return(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:m(p),children:[(0,t.jsxs)(w.f,{marginBottom:3,children:[(0,t.jsx)(C.f,{sx:{...O.subtitle,marginBottom:1},children:"Credit limit:"}),(0,t.jsx)(l.e,{name:"creditLimit",control:u,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(j.f,{leftLabel:(0,t.jsx)(I.default,{sx:{height:"18px"}}),rightLabel:"Incl VAT",sx:{width:"100%"},type:"number",inputMode:"decimal",InputProps:{inputProps:{min:0,step:.01}},value:r??"",onChange:n})}})]}),(0,t.jsxs)(w.f,{marginBottom:3,children:[(0,t.jsx)(C.f,{sx:{...O.subtitle,marginBottom:1},children:"Credit rating:"}),(0,t.jsx)(l.e,{name:"creditRating",control:u,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(E.f,{value:r||"",onChange:(e,t)=>n(t),placeholder:"Credit rating",onSearchChange:s,limitTags:1,variant:"standard",color:"secondary",loading:y,onOpen:()=>g(),options:S})}})]})]})},O={subtitle:{fontSize:"14px",lineHeight:"24px",marginBottom:"10px",fontWeight:300,color:"gray"}};var V=e.i(506656),B=e.i(800884),J=e.i(587369),H=e.i(396413);let U=n.f`
  query GetAccountEntriesTotals($where: AccountEntry_bool_exp, $locationId: Int) {
    meta: getDashboard_AccountEntry_calculatebalance_aggregate(
      where: $where
      args: { location_id: $locationId }
    ) {
      aggregate {
        debitTotal: sum {
          debit
        }
        creditTotal: sum {
          credit
        }
      }
    }
  }
`;class G{filters;constructor(e){this.filters=e}getLocation(){let{locationId:e}=this.filters;return e?{_or:[{locationId:{_eq:e}},{PaymentReconciliations:{locationId:{_eq:e}}}]}:null}getAccount(){let{accountId:e}=this.filters;return e?{accountId:{_eq:e}}:null}getType(){let{creditNote:e,paymentReceipt:t,proformaInvoice:r,unpaid:n,partiallyPaid:a,paid:i}=this.filters.type,o=[];return(e&&o.push("creditNote"),t&&o.push("paymentReceipt"),r&&o.push("proformaInvoice"),n&&o.push("unpaid"),a&&o.push("partial"),i&&o.push("paid"),0===o.length)?{type:{_in:[]},paymentStatus:{_in:[]}}:{type:{_in:[...o,"customerPpmInvoice","supplierPpmInvoice","invoice","customerGroupInvoice"]},paymentStatus:{_in:[...o]}}}getOutstandingLevel(){let{outstandingLevel:e}=this.filters;return e?{outstandingdays:{_gte:e.split("-")[0]||null,_lte:e.split("-")[1]||null}}:null}getTime(){let{startDate:e,endDate:t}=this.filters;return e||t?{_and:[{_or:[{_and:[{createdAt:{_gte:e}},{createdAt:{_lte:t}}]}]}]}:null}getInvoiceNumber(){let{invoiceNumber:e}=this.filters;return e?{_or:[{Invoices:{invoiceNumber:{_ilike:`%${e}%`}}},{Invoices:{Job:{number:{_ilike:`%${e}%`}}}},{PaymentReconciliations:{InvoiceEntry:{Invoices:{invoiceNumber:{_ilike:`%${e}%`}}}}},{PaymentReconciliations:{InvoiceEntry:{Invoices:{Job:{number:{_ilike:`%${e}%`}}}}}}]}:null}build(){let e=[this.getLocation(),this.getAccount(),this.getType(),this.getOutstandingLevel(),this.getTime(),this.getInvoiceNumber()].filter(e=>null!==e);return e.length>0?{_and:e}:{}}}var z=e.i(879436);let Y=e=>{let{accountId:n,locationId:a,edit:i=!0,meta:o,offCanvas:s,refetch:l}=e,[d,c]=(0,R.useState)(!0),u=(0,J.f)("(max-width: 600px)"),m=o?.finance||{},{data:f}=(0,r.t)(U,{variables:{locationId:a,where:new G({accountId:n,locationId:a,type:{creditNote:!0,paymentReceipt:!0,proformaInvoice:!0,unpaid:!0,partiallyPaid:!0,paid:!0}}).build()}}),h=(f?.aggregate?.debitTotal?.debit??0)-(f?.aggregate?.creditTotal?.credit??0),p=h>0&&m?.creditLimit?(0,V.f)(h/m.creditLimit*100,0):0;return(0,t.jsx)(H.f,{carousel:!1,category:"finance",entity:"CustomerCreditReport",entityId:a??n,title:"Credit report",showActionButtons:i,showItemActions:i,expanded:d,onEdit:i?e=>{e.stopPropagation(),s.show({title:"Edit credit details",content:(0,t.jsx)(M,{accountId:n,meta:o,refetch:l,toggleShow:s.close})})}:null,onChangeExpanded:(e,t)=>c(t),children:(0,t.jsxs)(w.f,{direction:u?"column":"row",justifyContent:u?"flex-start":"space-between",gap:1,pl:1,pr:u?1:4.5,children:[(0,t.jsxs)(w.f,{children:[(0,t.jsx)(C.f,{sx:{fontSize:12},children:"Balance"}),(0,t.jsx)(C.f,{children:(0,z.f)(h??0)})]}),(0,t.jsxs)(w.f,{direction:"row",gap:1.5,alignItems:"center",children:[(0,t.jsxs)(w.f,{children:[(0,t.jsx)(C.f,{sx:{fontSize:12},children:"Credit limit"}),(0,t.jsx)(C.f,{children:m?.creditLimit?(0,z.f)(m.creditLimit):"None set"})]}),!!m?.creditLimit&&(0,t.jsx)(B.f,{sx:{borderRadius:1},label:`${p}%`,size:"small",color:(e=>{let{percent:t,breakPoints:r=[]}=e,[n,a]=r.length>=2?r:[50,75];return t<=n?"success":t<=a?"info":"error"})({percent:p})})]}),(0,t.jsxs)(w.f,{children:[(0,t.jsx)(C.f,{sx:{fontSize:12},children:"Credit rating"}),(0,t.jsx)(C.f,{children:m?.creditRating?.label||"None set"})]})]})})};var K=e.i(871931),Q=e.i(760981),Z=e.i(302966),X=e.i(755548),ee=e.i(890854),et=e.i(362537),er=e.i(776204),en=e.i(51196),ea=e.i(152658),ei=e.i(652148),eo=e.i(152078);let es=e=>{let{accountId:r,data:n,refetch:a,toggleShow:i}=e,{errors:o,handleSubmit:s,register:c,control:u}=(0,l.G)({defaultValues:n,resolver:(0,d.yupResolver)(ea.f)}),[m]=(0,er.f)(en.R,{onCompleted:()=>{a(),i()}}),[f]=(0,er.f)(en.b,{onCompleted:()=>{a(),i()}}),h=async e=>{let t={bank:e.bank,accountNumber:e.accountNumber,bic:e.bic,iban:e.iban,routingNumber:e.routingNumber,stripeId:"ba_42g2s45sh46jl46h",accountId:r,status:"active",countryId:1,currencyId:1,meta:{showInInvoice:!!e.showInInvoice}};n?.id?await f({variables:{id:n.id,changes:t}}):await m({variables:{objects:[t]}})};return(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:s(h),children:[(0,t.jsx)(w.f,{marginBottom:2,children:(0,t.jsx)(ei.f,{name:"bank",label:"Bank name",inputRef:c,color:"secondary",variant:"standard",error:!!o.bank})}),(0,t.jsx)(w.f,{marginBottom:2,children:(0,t.jsx)(ei.f,{name:"accountNumber",label:"Account number",inputRef:c,color:"secondary",variant:"standard",error:!!o.accountNumber})}),(0,t.jsx)(w.f,{marginBottom:2,children:(0,t.jsx)(ei.f,{name:"routingNumber",label:"Routing number",inputRef:c,color:"secondary",variant:"standard",error:!!o.routingNumber})}),(0,t.jsx)(w.f,{marginBottom:2,children:(0,t.jsx)(ei.f,{name:"bic",label:"BIC",inputRef:c,color:"secondary",variant:"standard",error:!!o.bic})}),(0,t.jsx)(w.f,{marginBottom:2,children:(0,t.jsx)(ei.f,{name:"iban",label:"IBAN",inputRef:c,color:"secondary",variant:"standard",error:!!o.iban})}),(0,t.jsx)(l.e,{control:u,name:"showInInvoice",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(eo.f,{label:"Show in invoice",control:(0,t.jsx)(N.f,{checked:r||"",color:"secondary",onChange:e=>n(e.target?.checked)})})}})]})};var el=e.i(497844);let ed=e=>{let{accountId:r,data:n=[],edit:a=!0,refetch:i}=e,s=(0,o.f)(),l=[{field:"bank",headerName:"Bank",sortable:!1,minWidth:120,flex:1},{field:"accountNumber",headerName:"Account Number",minWidth:150,flex:1,sortable:!1},{field:"routingNumber",headerName:"Routing",minWidth:100,flex:1,sortable:!1},{field:"bic",headerName:"BIC",flex:1,sortable:!1},{field:"iban",headerName:"IBAN",minWidth:70,flex:1,sortable:!1},{field:"createdAt",headerName:"Date Added",minWidth:150,flex:1,sortable:!1,valueFormatter:e=>(0,et.default)(e).format("DD-MM-YYYY")},{field:"showInInvoice",headerName:"Show In Invoice",minWidth:150,flex:1,sortable:!1,renderCell:e=>{let{value:t}=e;return t?"True":"False"}},{field:"actions",headerName:"Actions",sortable:!1,flex:1,minWidth:80,renderCell(e){let{row:r}=e;return(0,t.jsx)(el.f,{actions:[{icon:"edit",tooltip:"Edit",onClick:e=>{e.stopPropagation(),c(e,r)}}]})}}],d=e=>{e.stopPropagation(),s.show({content:(0,t.jsx)(es,{accountId:r,refetch:i,toggleShow:s.close}),title:"Add Bank Account"})},c=(e,n)=>{e.stopPropagation(),s.show({content:(0,t.jsx)(es,{accountId:r,data:n,refetch:i,toggleShow:s.close}),title:"Edit Bank Account"})};return(0,t.jsxs)(K.f,{defaultExpanded:!0,children:[(0,t.jsxs)(Z.f,{children:[(0,t.jsx)(C.f,{flexShrink:0,variant:"h6",children:"Bank Accounts"}),a&&(0,t.jsx)(()=>(0,t.jsx)(w.f,{direction:"row",alignItems:"center",justifyContent:"flex-end",width:"100%",children:(0,t.jsx)(X.f,{color:"secondary",variant:"contained",onClick:d,children:"Edit"})}),{})]}),(0,t.jsx)(Q.f,{children:(0,t.jsx)(ee.f,{columns:l,rows:n.map(e=>({id:e.id,bank:e?.bank,accountNumber:e?.accountNumber,routingNumber:e?.routingNumber,bic:e?.bic,iban:e?.iban,stripeId:e.stripeId,createdAt:e.createdAt,showInInvoice:!!e.meta?.showInInvoice&&e.meta?.showInInvoice,actions:""}))})})]})};var ec=e.i(974266),eu=e.i(162440);let em=n.f`
  query GetSupplierCIS($supplierId: Int!) {
    account: Account_by_pk(id: $supplierId) {
      id
      cis
      cisPercentage
      cisStatus
      cisVerifiedDate
      cisVerifiedUser: CisVerifiedUser {
        id
        fullName
      }
    }
  }
`,ef=n.f`
  query GetSupplierJobsForCIS($supplierId: Int!, $limit: Int! = 50, $offset: Int! = 0) {
    jobs: Job(
      where: {
        supplierId: { _eq: $supplierId }
        type: { _eq: "reactive" }
        statusData: { _has_key: "accepted" }
        _not: { statusData: { _has_key: "validated" } }
      }
      limit: $limit
      offset: $offset
      order_by: { id: desc }
    ) {
      id
      number
      type
      status
      service: Service {
        id
        name
      }
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        taxonomy: Taxonomy {
          name
        }
      }
      sla: SLA {
        name
      }
    }
    meta: Job_aggregate(
      where: {
        supplierId: { _eq: $supplierId }
        type: { _eq: "reactive" }
        statusData: { _has_key: "accepted" }
        _not: { statusData: { _has_key: "validated" } }
      }
    ) {
      aggregate {
        count
      }
    }
  }
`;var eh=e.i(74633),ep=e.i(65295),eg=e.i(219295),ex=e.i(890350),eb=e.i(631328),ev=e.i(864883),ey=e.i(684779),ej=e.i(16135),eI=e.i(477882),ew=e.i(356119),eC=e.i(122989);e.i(443645);var eS=e.i(648116),e_=e.i(529422),eT=e.i(498681),e$=e.i(122965),eN=e.i(688870),ek=e.i(280445);let eR=e=>{let{supplierId:n,openJobCanvas:a=!1,onConfirm:i,onCancel:o}=e,s=(0,eT.f)(),l=s.admin.jobSetting.jobNumberPrefix,d=s.admin.jobSetting.jobNumberSuffix,{reference:c,pagination:u}=(0,e$.f)({pageFromUrl:!1}),{data:{jobs:m,meta:f}={jobs:[],meta:{aggregate:{count:0}}},loading:h}=(0,r.t)(ef,{variables:{supplierId:n,...u}}),p=(0,R.useMemo)(()=>[{minWidth:60,field:"id",headerName:"Job ID",sortable:!1,renderCell:e=>{let{row:r}=e;return(0,t.jsx)(e_.f,{id:r.id,number:r.number,openCanvas:a,isBlank:!a,isHref:!a,type:r.type,numberPrefix:l,numberSuffix:d})}},{maxWidth:80,field:"priority",headerName:"Priority",sortable:!1},{minWidth:150,flex:1,field:"service",headerName:"Service",sortable:!1},{minWidth:80,field:"type",headerName:"Type",sortable:!1},{minWidth:150,flex:1,field:"description",headerName:"Description",sortable:!1}],[l,d,a]),g=(0,R.useMemo)(()=>m.map(e=>({id:e.id,type:e.type,number:e.number,priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.shortJobDesc?.[0]?.taxonomy.name||"-"})),[m]);return(0,t.jsxs)(eq,{component:T.f,centered:!0,fullscreenBelow:600,initialWidth:800,minWidth:320,minHeight:200,sides:["right","bottom","top-left","top-right","bottom-left","bottom-right"],children:[(0,t.jsx)(C.f,{variant:"h6",sx:{paddingBottom:2,flexShrink:0},children:"Some job finances will be affected"}),(0,t.jsxs)(eA,{children:[(0,t.jsx)(C.f,{sx:{textAlign:"left"},children:"Please note that by enabling CIS deductions, work order finances that are not already in a validated status will be updated to reflect this change. Please de-select CIS deductions at work order level as appropriate."}),!h&&g.length>0&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(C.f,{sx:{fontWeight:"bold",padding:"16px 0 0 0"},children:"Affected jobs:"}),(0,t.jsx)(eh.s,{autoHeight:!0,columns:p,rows:g,loading:h,totalCount:f.aggregate.count,...c})]})]}),(0,t.jsxs)(eP,{direction:"row",spacing:2,justifyContent:"flex-end",children:[(0,t.jsx)(X.f,{onClick:o,color:"danger",variant:"contained",children:"Cancel"}),(0,t.jsx)(X.f,{onClick:i,color:"secondary",variant:"contained",children:"Confirm"})]})]})},eq=(0,ek.f)(eN.f)(e=>{let{theme:t}=e;return{display:"flex",flexDirection:"column",padding:`${t.spacing(2)} !important`,borderRadius:"8px",overflow:"hidden"}}),eA=(0,ek.f)(w.f)({flex:"1 1 auto",minHeight:0,overflow:"auto"}),eP=(0,ek.f)(w.f)(e=>{let{theme:t}=e;return{flexShrink:0,paddingTop:t.spacing(2)}}),eD=e=>{let{supplierId:r,defaultValues:n,close:a}=e,[i,o]=(0,eS.f)(),d=(0,b.f)(),{recalcModal:c,showRecalcErrors:u}=(0,q.S)(),m=(0,s.f)(),[f,h]=(0,R.useState)(!1),{control:p,handleSubmit:g,errors:v,watch:y,setValue:j}=(0,l.G)({resolver:(0,eg.yupResolver)(eW),defaultValues:n}),I=y("cisStatus"),C=y("cisPercentage"),S=(0,R.useRef)(C),_=(0,eb.s)(I);(0,R.useEffect)(()=>{_!==I&&(I===ex.T.UNVERIFIED?(j("cisPercentage",30),S.current=C):j("cisPercentage",S.current))},[I,j,C,_]);let[T,{isLoading:$}]=(0,x.f)("/supplier/cis/manage",{queryKey:"supplier-cis-manage",method:"POST",onCompleted:async e=>{d.show({content:"Supplier CIS was updated successfully.",severity:"success"}),m.refetchQueries({include:["GetSupplierCIS"]}),await u(e)||a?.()},onError:e=>{d.show({content:`Error: ${e.message}`,severity:"error"})}}),N=async e=>{let n=!1;await o({content:e=>{let{onClose:a}=e;return(0,t.jsx)(eR,{supplierId:r,onConfirm:()=>{n=!0,a()},onCancel:()=>{a()}})}}),n&&await T({body:{supplierId:r,cis:e.cis,cisPercentage:e.cisPercentage,cisStatus:e.cisStatus}})};return(0,t.jsxs)(t.Fragment,{children:[i,c,(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:g(N),children:[(0,t.jsx)(ey.f,{open:$,sx:{zIndex:1e5},children:(0,t.jsx)(eI.f,{sx:{padding:4},children:(0,t.jsxs)(w.f,{direction:"column",alignItems:"center",children:[(0,t.jsx)(ec.f,{color:"secondary"}),(0,t.jsx)(ew.f,{variant:"h6",mt:2,fontWeight:500,children:"Please do not close this page."}),(0,t.jsx)(ew.f,{variant:"h6",fontWeight:500,children:"We are recalculating your job's finances..."})]})})}),(0,t.jsxs)(w.f,{spacing:2,children:[(0,t.jsx)(l.e,{control:p,name:"cisStatus",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(eC.f,{fullWidth:!0,value:r,onChange:n,options:ev.f,label:"CIS status",variant:"standard",color:"secondary",renderValue:e=>{let r=ev.f.find(t=>t.value===e);return r?(0,t.jsx)(ej.f,{label:r.label,color:r.color,size:"small"}):""},renderOption:e=>(0,t.jsx)(ej.f,{label:e.label,color:e.color,size:"small"}),error:!!v.cisStatus,helperText:v.cisStatus?.message})}}),(0,t.jsx)(l.e,{control:p,name:"cis",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(ei.f,{value:r,onChange:n,label:"CIS number",fullWidth:!0,variant:"standard",color:"secondary",error:!!v.cis,helperText:v.cis?.message})}}),(0,t.jsx)(l.e,{control:p,name:"cisPercentage",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(ei.f,{value:r,onChange:n,label:"Percentage withheld",fullWidth:!0,variant:"standard",color:"secondary",type:"number",onFocus:()=>h(!0),onBlur:()=>h(!1),InputLabelProps:{shrink:f||""!==r&&null!=r},inputProps:{min:0,max:100,step:.1},error:!!v.cisPercentage,helperText:v.cisPercentage?.message})}})," "]})]})]})},eW=c.t().shape({cis:c.x().matches(/^\d{10}$/,"CIS must be a number with 10 digits").required("CIS is required"),cisStatus:c.x().oneOf(Object.values(ex.T)).required("CIS status is required"),cisPercentage:c.H().min(0,"Percentage withheld must be 0 or greater").max(100,"Percentage withheld must be 100 or less").required("Percentage withheld is required").typeError("Percentage withheld is required")}),eE=e=>{let{supplierId:n,defaultExpanded:a=!0}=e,[i,s]=(0,eS.f)(),l=(0,o.f)(),d=(0,b.f)(),{recalcModal:c,showRecalcErrors:u}=(0,q.S)(),{data:m,loading:f,refetch:h}=(0,r.t)(em,{variables:{supplierId:n}}),[p,{isLoading:g}]=(0,x.f)(`/supplier/cis/delete/${n}`,{queryKey:"supplier-cis-delete",method:"DELETE",onCompleted:e=>{d.show({content:"Supplier CIS was deleted successfully.",severity:"success"}),h(),u(e)},onError:e=>{d.show({content:`Error: ${e.message}`,severity:"error"})}}),v=(0,R.useCallback)(e=>{e.stopPropagation();let r=(e=>{if(e?.cis&&e?.cisPercentage&&e?.cisStatus)return{cis:e.cis,cisStatus:e.cisStatus,cisPercentage:e.cisPercentage}})(m?.account);l.show({content:(0,t.jsx)(eD,{supplierId:n,defaultValues:r,close:l.close}),title:"Manage CIS"})},[m?.account,l,n]),y=(0,R.useCallback)(async()=>{let e=!1;await s({sx:{zIndex:1199},content:r=>{let{onClose:a}=r;return(0,t.jsx)(eR,{supplierId:n,openJobCanvas:!0,onConfirm:()=>{e=!0,a()},onCancel:a})}}),e&&await p()},[p,s,n]),j=(0,R.useCallback)(e=>{let t=[{tooltip:e.cis?"Edit":"Add",icon:"edit",onClick:v}];return e.cis&&t.push({tooltip:"Delete",icon:"delete",onClick:y}),t},[y,v]),I=(0,R.useMemo)(()=>[{field:"cis",headerName:"Verification number",flex:1,minWidth:150,renderCell:e=>{let{row:t}=e;return t.cis?t.cis:"-"}},{field:"cisPercentage",headerName:"Percentage withheld",flex:1,minWidth:150,renderCell:e=>{let{row:t}=e;return t.cisPercentage?`${t.cisPercentage}%`:"-"}},{field:"cisStatus",headerName:"CIS Status",flex:1,minWidth:150,renderCell:e=>{let{row:r}=e,n=ev.f.find(e=>e.value===r.cisStatus);return n?(0,t.jsx)(B.f,{label:n.label,color:n.color}):"N/A"}},{field:"cisVerifiedUser",headerName:"User",flex:1,minWidth:150,renderCell:e=>{let{row:t}=e;return t.cisVerifiedUser?t.cisVerifiedUser.fullName:"-"}},{field:"cisVerifiedDate",headerName:"Verified on",flex:1,minWidth:150,renderCell:e=>{let{row:r}=e;return r.cisVerifiedDate?(0,t.jsx)(C.f,{children:(0,ep.f)(r.cisVerifiedDate,!0)}):"-"}},{field:"actions",headerName:"Actions",flex:1,minWidth:100,renderCell:e=>{let{row:r}=e;return(0,t.jsx)(el.f,{actions:j(r)})}}],[j]),S=(0,R.useMemo)(()=>m?.account?[m.account]:[],[m]);return(0,t.jsxs)("div",{children:[i,(0,t.jsx)(ey.f,{open:g,sx:{zIndex:1e5},children:(0,t.jsx)(eI.f,{sx:{padding:4},children:(0,t.jsxs)(w.f,{direction:"column",alignItems:"center",children:[(0,t.jsx)(ec.f,{color:"secondary"}),(0,t.jsx)(C.f,{variant:"h6",mt:2,fontWeight:500,children:"Please do not close this page."}),(0,t.jsx)(C.f,{variant:"h6",fontWeight:500,children:"We are recalculating your job's finances..."})]})})}),(0,t.jsxs)(K.f,{defaultExpanded:a,children:[(0,t.jsx)(Z.f,{expandIcon:(0,t.jsx)(eu.default,{}),"aria-controls":"panel1-content",id:"panel1-header",children:(0,t.jsxs)(w.f,{direction:"row",justifyContent:"space-between",alignItems:"center",width:"100%",children:[(0,t.jsx)(C.f,{variant:"h6",children:"CIS"}),(0,t.jsx)(X.f,{variant:"contained",color:"secondary",onClick:v,sx:{mr:2},children:m?.account?.cis?"Edit":"Add"})]})}),(0,t.jsx)(Q.f,{children:(0,t.jsx)(eh.s,{loading:f,columns:I,rows:S})})]}),c]})},eL=n.f`
  query GetSupplierReverseCharge($supplierId: Int!) {
    account: Account_by_pk(id: $supplierId) {
      reverseCharge
    }
  }
`,eF=n.f`
  query GetSupplierJobsForReverseCharge($supplierId: Int!, $limit: Int! = 50, $offset: Int! = 0) {
    jobs: Job(
      where: {
        supplierId: { _eq: $supplierId }
        type: { _eq: "reactive" }
        statusData: { _has_key: "accepted" }
        _not: { statusData: { _has_key: "validated" } }
      }
      limit: $limit
      offset: $offset
      order_by: { id: desc }
    ) {
      id
      number
      type
      status
      service: Service {
        id
        name
      }
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        taxonomy: Taxonomy {
          name
        }
      }
      sla: SLA {
        name
      }
    }
    meta: Job_aggregate(
      where: {
        supplierId: { _eq: $supplierId }
        type: { _eq: "reactive" }
        statusData: { _has_key: "accepted" }
        _not: { statusData: { _has_key: "validated" } }
      }
    ) {
      aggregate {
        count
      }
    }
  }
`;var eM=e.i(886779);let eO=e=>{let{supplierId:n,onConfirm:a,onCancel:i}=e,o=(0,eT.f)(),s=o.admin.jobSetting.jobNumberPrefix,l=o.admin.jobSetting.jobNumberSuffix,{reference:d,pagination:c}=(0,e$.f)({pageFromUrl:!1}),{data:{jobs:u,meta:m}={jobs:[],meta:{aggregate:{count:0}}},loading:f}=(0,r.t)(eF,{variables:{supplierId:n,...c}}),h=(0,R.useMemo)(()=>[{minWidth:60,field:"id",headerName:"Job ID",sortable:!1,renderCell:e=>{let{row:r}=e;return(0,t.jsx)(e_.f,{id:r.id,number:r.number,openCanvas:!0,type:r.type,numberPrefix:s,numberSuffix:l})}},{maxWidth:80,field:"priority",headerName:"Priority",sortable:!1},{minWidth:150,flex:1,field:"service",headerName:"Service",sortable:!1},{minWidth:80,field:"type",headerName:"Type",sortable:!1},{minWidth:150,flex:1,field:"description",headerName:"Description",sortable:!1}],[s,l]),p=(0,R.useMemo)(()=>u.map(e=>({id:e.id,type:e.type,number:e.number,priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.shortJobDesc?.[0]?.taxonomy.name||"-"})),[u]);return(0,t.jsxs)(eV,{component:T.f,centered:!0,fullscreenBelow:600,initialWidth:800,minWidth:320,minHeight:200,sides:["right","bottom","top-left","top-right","bottom-left","bottom-right"],children:[(0,t.jsx)(C.f,{variant:"h6",sx:{paddingBottom:2,flexShrink:0},children:"Some job finances will be affected"}),(0,t.jsxs)(eB,{children:[(0,t.jsx)(C.f,{sx:{textAlign:"left"},children:"Please note that by enabling reverse charge functionality, work order finances that are not validated will be updated to reflect this change. Please de-select reverse charge invoicing at work order level as appropriate."}),!f&&p.length>0&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(C.f,{sx:{fontWeight:"bold",padding:"16px 0 0 0"},children:"Affected jobs:"}),(0,t.jsx)(eh.s,{autoHeight:!0,columns:h,rows:p,loading:f,totalCount:m.aggregate.count,...d})]})]}),(0,t.jsxs)(eJ,{direction:"row",spacing:2,justifyContent:"flex-end",children:[(0,t.jsx)(X.f,{onClick:i,color:"danger",variant:"contained",children:"Cancel"}),(0,t.jsx)(X.f,{onClick:a,color:"secondary",variant:"contained",children:"Confirm"})]})]})},eV=(0,ek.f)(eN.f)(e=>{let{theme:t}=e;return{display:"flex",flexDirection:"column",padding:`${t.spacing(2)} !important`,borderRadius:"8px",overflow:"hidden"}}),eB=(0,ek.f)(w.f)({flex:"1 1 auto",minHeight:0,overflow:"auto"}),eJ=(0,ek.f)(w.f)(e=>{let{theme:t}=e;return{flexShrink:0,paddingTop:t.spacing(2)}}),eH=e=>{let{defaultExpanded:n=!0,supplierId:a}=e,[i,o]=(0,eS.f)(),s=(0,b.f)(),{recalcModal:l,showRecalcErrors:d}=(0,q.S)(),{data:c,refetch:u}=(0,r.t)(eL,{variables:{supplierId:a}}),[m,{isLoading:f}]=(0,x.f)("/supplier/reverse-charge",{queryKey:"supplier-reverse-charge",method:"POST",onCompleted:e=>{s.show({content:"Supplier reverse charge updated successfully.",severity:"success"}),u(),d(e)},onError:e=>{s.show({content:`Error: ${e.message}`,severity:"error"})}}),h=async(e,r)=>{let n=!1;await o({sx:{zIndex:1199},content:e=>{let{onClose:r}=e;return(0,t.jsx)(eO,{supplierId:a,onConfirm:()=>{n=!0,r()},onCancel:()=>{r()}})}}),n&&await m({body:{supplierId:a,reverseCharge:r}})};return(0,t.jsxs)("div",{children:[i,(0,t.jsx)(ey.f,{open:f,sx:{zIndex:1e5},children:(0,t.jsx)(eI.f,{sx:{padding:4},children:(0,t.jsxs)(eM.f,{direction:"column",alignItems:"center",children:[(0,t.jsx)(ec.f,{color:"secondary"}),(0,t.jsx)(ew.f,{variant:"h6",mt:2,fontWeight:500,children:"Please do not close this page."}),(0,t.jsx)(ew.f,{variant:"h6",fontWeight:500,children:"We are recalculating your job's finances..."})]})})}),(0,t.jsxs)(K.f,{defaultExpanded:n,children:[(0,t.jsx)(Z.f,{expandIcon:(0,t.jsx)(eu.default,{}),"aria-controls":"panel1-content",id:"panel1-header",children:"Reverse charge"}),(0,t.jsx)(Q.f,{children:(0,t.jsx)(eo.f,{control:(0,t.jsx)(N.f,{color:"secondary",checked:c?.account?.reverseCharge,onChange:h}),label:"Apply reverse charge",color:"secondary"})})]}),l]})},eU=n.f`
  query GetCustomerCIS($customerId: Int!) {
    account: Account_by_pk(id: $customerId) {
      id
      vatId
      cisPercentage
      cis
    }
  }
`,eG=n.f`
  query GetCustomerJobsForCIS($customerId: Int!, $limit: Int! = 50, $offset: Int! = 0) {
    jobs: Job(
      where: {
        customerId: { _eq: $customerId }
        type: { _eq: "reactive" }
        _not: { statusData: { _has_key: "validated" } }
      }
      limit: $limit
      offset: $offset
      order_by: { id: desc }
    ) {
      id
      number
      type
      status
      service: Service {
        id
        name
      }
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        taxonomy: Taxonomy {
          name
        }
      }
      sla: SLA {
        name
      }
    }
    meta: Job_aggregate(
      where: {
        customerId: { _eq: $customerId }
        type: { _eq: "reactive" }
        _not: { statusData: { _has_key: "validated" } }
      }
    ) {
      aggregate {
        count
      }
    }
  }
`,ez=e=>{let{customerId:n,openJobCanvas:a=!1,isEnabling:i=!1,onConfirm:o,onCancel:s}=e,l=(0,eT.f)(),d=l.admin.jobSetting.jobNumberPrefix,c=l.admin.jobSetting.jobNumberSuffix,{reference:u,pagination:m}=(0,e$.f)({pageFromUrl:!1}),{data:{jobs:f,meta:h}={jobs:[],meta:{aggregate:{count:0}}},loading:p}=(0,r.t)(eG,{variables:{customerId:n,...m}}),g=(0,R.useMemo)(()=>[{minWidth:60,field:"id",headerName:"Job ID",sortable:!1,renderCell:e=>{let{row:r}=e;return(0,t.jsx)(e_.f,{id:r.id,number:r.number,openCanvas:a,isBlank:!a,isHref:!a,type:r.type,numberPrefix:d,numberSuffix:c})}},{maxWidth:80,field:"priority",headerName:"Priority",sortable:!1},{minWidth:150,flex:1,field:"service",headerName:"Service",sortable:!1},{minWidth:80,field:"type",headerName:"Type",sortable:!1},{minWidth:150,flex:1,field:"description",headerName:"Description",sortable:!1}],[d,c,a]),x=(0,R.useMemo)(()=>f.map(e=>({id:e.id,type:e.type,number:e.number,priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.shortJobDesc?.[0]?.taxonomy.name||"-"})),[f]);return(0,t.jsxs)(eY,{component:T.f,centered:!0,fullscreenBelow:600,initialWidth:800,minWidth:320,minHeight:200,sides:["right","bottom","top-left","top-right","bottom-left","bottom-right"],children:[(0,t.jsx)(C.f,{variant:"h6",sx:{paddingBottom:2,flexShrink:0},children:"Some job finances will be affected"}),(0,t.jsxs)(eK,{children:[(0,t.jsxs)(C.f,{sx:{textAlign:"left"},children:["Please note that by ",i?"enabling":"removing"," CIS deductions, work order finances that are not already in a validated status will be updated to reflect this change.",i&&" Please de-select CIS deductions at work order level as appropriate."]}),!p&&x.length>0&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(C.f,{sx:{fontWeight:"bold",padding:"16px 0 0 0"},children:"Affected jobs:"}),(0,t.jsx)(eh.s,{autoHeight:!0,columns:g,rows:x,loading:p,totalCount:h.aggregate.count,...u})]})]}),(0,t.jsxs)(eQ,{direction:"row",spacing:2,justifyContent:"flex-end",children:[(0,t.jsx)(X.f,{onClick:s,color:"danger",variant:"contained",children:"Cancel"}),(0,t.jsx)(X.f,{onClick:o,color:"secondary",variant:"contained",children:"Confirm"})]})]})},eY=(0,ek.f)(eN.f)(e=>{let{theme:t}=e;return{display:"flex",flexDirection:"column",padding:`${t.spacing(2)} !important`,borderRadius:"8px",overflow:"hidden"}}),eK=(0,ek.f)(w.f)({flex:"1 1 auto",minHeight:0,overflow:"auto"}),eQ=(0,ek.f)(w.f)(e=>{let{theme:t}=e;return{flexShrink:0,paddingTop:t.spacing(2)}}),eZ=e=>{let{customerId:r,defaultValues:n,close:a}=e,[i,o]=(0,eS.f)(),{recalcModal:d,showRecalcErrors:c}=(0,q.S)(),u=(0,b.f)(),m=(0,s.f)(),[f,h]=(0,R.useState)(!1),{control:p,handleSubmit:g,errors:v}=(0,l.G)({resolver:(0,eg.yupResolver)(eX),defaultValues:n}),[y,{isLoading:j}]=(0,x.f)("/customer/cis/manage",{queryKey:"customer-cis-manage",method:"POST",onCompleted:async e=>{u.show({content:"Customer CIS was updated successfully.",severity:"success"}),m.refetchQueries({include:["GetCustomerCIS"]}),!await c(e)&&a&&a()},onError:e=>{u.show({content:`Error: ${e.message}`,severity:"error"})}}),I=async e=>{let n=!1;await o({content:e=>{let{onClose:a}=e;return(0,t.jsx)(ez,{customerId:r,isEnabling:!0,onConfirm:()=>{n=!0,a()},onCancel:()=>{a()}})}}),n&&await y({body:{customerId:r,cisPercentage:e.cisPercentage,cis:e.cis}})};return(0,t.jsxs)(t.Fragment,{children:[i,d,(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:g(I),children:[(0,t.jsx)(ey.f,{open:j,sx:{zIndex:1e5},children:(0,t.jsx)(eI.f,{sx:{padding:4},children:(0,t.jsxs)(w.f,{direction:"column",alignItems:"center",children:[(0,t.jsx)(ec.f,{color:"secondary"}),(0,t.jsx)(ew.f,{variant:"h6",mt:2,fontWeight:500,children:"Please do not close this page."}),(0,t.jsx)(ew.f,{variant:"h6",fontWeight:500,children:"We are recalculating your job's finances..."})]})})}),(0,t.jsxs)(w.f,{spacing:2,children:[(0,t.jsx)(l.e,{control:p,name:"cis",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(ei.f,{value:r,onChange:n,label:"CIS number",fullWidth:!0,variant:"standard",color:"secondary",error:!!v.cis,helperText:v.cis?.message})}}),(0,t.jsx)(l.e,{control:p,name:"cisPercentage",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(ei.f,{value:r,onChange:n,label:"Percentage withheld",fullWidth:!0,variant:"standard",color:"secondary",type:"number",onFocus:()=>h(!0),onBlur:()=>h(!1),InputLabelProps:{shrink:f||""!==r&&null!=r},inputProps:{min:0,max:100,step:.1},error:!!v.cisPercentage,helperText:v.cisPercentage?.message})}})]})]})]})},eX=c.t().shape({cis:c.x().matches(/^\d{10}$/,"CIS must be a number with 10 digits").required("CIS is required"),cisPercentage:c.H().min(0,"Percentage withheld must be 0 or greater").max(100,"Percentage withheld must be 100 or less").required("Percentage withheld is required").typeError("Percentage withheld is required")}),e0=e=>e?.cisPercentage!==null&&e?.cisPercentage!==void 0,e1=e=>{let{customerId:n,defaultExpanded:a=!0}=e,[i,s]=(0,eS.f)(),{recalcModal:l,showRecalcErrors:d}=(0,q.S)(),c=(0,o.f)(),u=(0,b.f)(),{data:m,loading:f,refetch:h}=(0,r.t)(eU,{variables:{customerId:n}}),[p,{isLoading:g}]=(0,x.f)(`/customer/cis/delete/${n}`,{queryKey:"customer-cis-delete",method:"DELETE",onCompleted:e=>{u.show({content:"Customer CIS was deleted successfully.",severity:"success"}),h(),d(e)},onError:e=>{u.show({content:`Error: ${e.message}`,severity:"error"})}}),v=(0,R.useCallback)(e=>{e.stopPropagation();let r=(e=>{let t=e?.cisPercentage;if(null!=t)return{cisPercentage:t,cis:e?.cis??""}})(m?.account);c.show({content:(0,t.jsx)(eZ,{customerId:n,defaultValues:r,close:c.close}),title:"Manage CIS"})},[m?.account,c,n]),y=(0,R.useCallback)(async()=>{let e=!1;await s({sx:{zIndex:1199},content:r=>{let{onClose:a}=r;return(0,t.jsx)(ez,{customerId:n,openJobCanvas:!0,onConfirm:()=>{e=!0,a()},onCancel:a})}}),e&&await p()},[p,s,n]),j=(0,R.useCallback)(e=>{let t=[{tooltip:e0(e)?"Edit":"Add",icon:"edit",onClick:v}];return e0(e)&&t.push({tooltip:"Delete",icon:"delete",onClick:y}),t},[y,v]),I=(0,R.useMemo)(()=>[{field:"cis",headerName:"CIS number",flex:1,minWidth:150,renderCell:e=>{let{row:t}=e;return t.cis?t.cis:"-"}},{field:"cisPercentage",headerName:"Percentage withheld",flex:1,minWidth:150,renderCell:e=>{let{row:t}=e,r=t.cisPercentage;return null==r?"-":`${r}%`}},{field:"actions",headerName:"Actions",minWidth:50,renderCell:e=>{let{row:r}=e;return(0,t.jsx)(el.f,{actions:j(r)})}}],[j]),S=(0,R.useMemo)(()=>m?.account?[m.account]:[],[m]);return(0,t.jsxs)("div",{children:[i,l,(0,t.jsx)(ey.f,{open:g,sx:{zIndex:1e5},children:(0,t.jsx)(eI.f,{sx:{padding:4},children:(0,t.jsxs)(w.f,{direction:"column",alignItems:"center",children:[(0,t.jsx)(ec.f,{color:"secondary"}),(0,t.jsx)(C.f,{variant:"h6",mt:2,fontWeight:500,children:"Please do not close this page."}),(0,t.jsx)(C.f,{variant:"h6",fontWeight:500,children:"We are recalculating your job's finances..."})]})})}),(0,t.jsxs)(K.f,{defaultExpanded:a,children:[(0,t.jsx)(Z.f,{expandIcon:(0,t.jsx)(eu.default,{}),"aria-controls":"panel1-content",id:"panel1-header",children:(0,t.jsxs)(w.f,{direction:"row",justifyContent:"space-between",alignItems:"center",width:"100%",children:[(0,t.jsx)(C.f,{variant:"h6",children:"CIS"}),(0,t.jsx)(X.f,{variant:"contained",color:"secondary",onClick:v,sx:{mr:2},children:e0(m?.account)?"Edit":"Add"})]})}),(0,t.jsx)(Q.f,{children:(0,t.jsx)(eh.s,{loading:f,columns:I,rows:S})})]})]})},e2=n.f`
  query GetCustomerReverseCharge($customerId: Int!) {
    account: Account_by_pk(id: $customerId) {
      id
      vatId
      reverseCharge
      defaultVatRate
    }
  }
`,e5=n.f`
  query GetCustomerJobsForReverseCharge($customerId: Int!, $limit: Int! = 50, $offset: Int! = 0) {
    jobs: Job(
      where: {
        customerId: { _eq: $customerId }
        type: { _eq: "reactive" }
        _not: { statusData: { _has_key: "validated" } }
      }
      limit: $limit
      offset: $offset
      order_by: { id: desc }
    ) {
      id
      number
      type
      status
      service: Service {
        id
        name
      }
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        taxonomy: Taxonomy {
          name
        }
      }
      sla: SLA {
        name
      }
    }
    meta: Job_aggregate(
      where: {
        customerId: { _eq: $customerId }
        type: { _eq: "reactive" }
        _not: { statusData: { _has_key: "validated" } }
      }
    ) {
      aggregate {
        count
      }
    }
  }
`;var e6=e.i(262999),e8=e.i(936641),e4=e.i(218659);let e3=e=>{let{customerId:n,isEnabling:a=!1,onConfirm:i,onCancel:o}=e,s=(0,eT.f)(),l=s.admin.jobSetting.jobNumberPrefix,d=s.admin.jobSetting.jobNumberSuffix,{reference:c,pagination:u}=(0,e$.f)({pageFromUrl:!1}),{data:{jobs:m,meta:f}={jobs:[],meta:{aggregate:{count:0}}},loading:h,error:g}=(0,r.t)(e5,{variables:{customerId:n,...u}}),x=h||!!g,b=f.aggregate.count,v=!h&&!g&&b>0,y=!h&&!g&&0===b,j=(0,R.useMemo)(()=>[{minWidth:60,field:"id",headerName:"Job ID",sortable:!1,renderCell:e=>{let{row:r}=e;return(0,t.jsx)(e_.f,{id:r.id,number:r.number,openCanvas:!0,type:r.type,numberPrefix:l,numberSuffix:d})}},{maxWidth:80,field:"priority",headerName:"Priority",sortable:!1},{minWidth:150,flex:1,field:"service",headerName:"Service",sortable:!1},{minWidth:80,field:"type",headerName:"Type",sortable:!1},{minWidth:150,flex:1,field:"description",headerName:"Description",sortable:!1}],[l,d]),I=(0,R.useMemo)(()=>m.map(e=>({id:e.id,type:e.type,number:e.number,priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.shortJobDesc?.[0]?.taxonomy.name||"-"})),[m]);return(0,t.jsxs)(e7,{component:T.f,centered:!0,fullscreenBelow:600,initialWidth:800,initialHeight:560,minWidth:320,minHeight:200,sides:["right","bottom","top-left","top-right","bottom-left","bottom-right"],children:[(0,t.jsx)(C.f,{variant:"h6",sx:{paddingBottom:2,flexShrink:0},children:y?"Confirm reverse charge change":"Some job finances will be affected"}),(0,t.jsxs)(e9,{children:[a&&(0,t.jsx)(e8.f,{severity:"warning",sx:{mb:2,flexShrink:0},children:"Customer VAT registration has not been confirmed. Please ensure the customer is VAT registered before enabling reverse charge invoicing."}),(0,t.jsx)(C.f,{sx:{textAlign:"left",flexShrink:0},children:"Please note that by enabling reverse charge functionality, work order finances that are not validated will be updated to reflect this change. Please de-select reverse charge invoicing at work order level as appropriate."}),g&&(0,t.jsx)(e8.f,{severity:"error",sx:{mt:2,flexShrink:0},children:"Could not load affected jobs. Cancel and try again."}),h&&(0,t.jsx)(w.f,{flex:1,alignItems:"center",justifyContent:"center",sx:{minHeight:180},children:(0,t.jsx)(_.f,{color:"secondary"})}),v&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(C.f,{sx:{fontWeight:"bold",padding:"16px 0 0 0",flexShrink:0},children:"Affected jobs:"}),(0,t.jsx)(eh.s,{autoHeight:!0,columns:j,rows:I,loading:h,totalCount:f.aggregate.count,...c})]}),y&&(0,t.jsx)(p.f,{sx:{flex:1,minHeight:0,pt:1},children:(0,t.jsx)(e4.f,{imageSrc:"/static/icons/no_locations_found.svg",imageSx:{width:220,height:180},title:"No jobs affected",subtitleFirstLine:"No work order finances will be recalculated for this change.",subtitleSecondLine:"You can still confirm to save the reverse charge setting."})})]}),(0,t.jsxs)(te,{direction:"row",spacing:2,justifyContent:"flex-end",children:[(0,t.jsx)(X.f,{onClick:o,color:"danger",variant:"contained",children:"Cancel"}),(0,t.jsx)(X.f,{onClick:i,color:"secondary",variant:"contained",disabled:x,children:"Confirm"})]})]})},e7=(0,ek.f)(eN.f)(e=>{let{theme:t}=e;return{display:"flex",flexDirection:"column",padding:`${t.spacing(2)} !important`,borderRadius:"8px",overflow:"hidden"}}),e9=(0,ek.f)(w.f)({flex:"1 1 auto",minHeight:0,overflow:"auto"}),te=(0,ek.f)(w.f)(e=>{let{theme:t}=e;return{flexShrink:0,paddingTop:t.spacing(2)}});var tt=e.i(536422),tr=e.i(995070);let tn=(0,c.t)().shape({defaultVatRate:(0,c.H)().nullable().transform((e,t)=>""===t||null==t?null:e).typeError(tr.i).min(0,tr.i).max(100,tr.i).test("max-two-decimals",tr.i,tr.b)});var ta=e.i(917569);let ti=n.f`
  query GetCustomerJobsForDefaultVat($where: Job_bool_exp!, $limit: Int! = 50, $offset: Int! = 0) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: { id: desc }) {
      id
      number
      type
      status
      service: Service {
        id
        name
      }
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        taxonomy: Taxonomy {
          name
        }
      }
      sla: SLA {
        name
      }
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        count
      }
    }
  }
`;var to=e.i(581384),ts=e.i(946028);let tl=e=>`${e??to.f}%`,td=e=>{let{customerId:n,previousRate:a,nextRate:i,onConfirm:o,onCancel:s}=e,l=(0,eT.f)(),d=l.admin.jobSetting.jobNumberPrefix,c=l.admin.jobSetting.jobNumberSuffix,u=a===i,{reference:m,pagination:f}=(0,e$.f)({pageFromUrl:!1}),h=(0,R.useMemo)(()=>({customerId:{_eq:n},type:{_in:["reactive","ppm"]},status:{_neq:"canceled"},_and:[{_or:[{meta:{_is_null:!0}},{_not:{meta:{_contains:{customerCustomVat:{enabled:!0}}}}}]},{_not:{statusData:{_has_key:"validated"}}}]}),[n]),{data:{jobs:g,meta:x}={jobs:[],meta:{aggregate:{count:0}}},loading:b,error:v}=(0,r.t)(ti,{variables:{where:h,...f}}),y=b||!!v,j=!b&&!v&&g.length>0,I=!b&&!v&&0===g.length,S=(0,R.useMemo)(()=>[{minWidth:60,field:"id",headerName:"Job ID",sortable:!1,renderCell:e=>{let r,n,{row:a}=e;return(0,t.jsx)(ta.f,{href:`/dashboard/issues/view?id=${a.number}`,target:"_blank",rel:"noopener noreferrer",underline:"hover",color:"secondary",onClick:e=>e.stopPropagation(),children:(r=a.type,n=a.number,[(0,ts.f)(r),d,n,c].filter(e=>null!=e&&""!==e).join(" "))})}},{maxWidth:80,field:"priority",headerName:"Priority",sortable:!1},{minWidth:150,flex:1,field:"service",headerName:"Service",sortable:!1},{minWidth:80,field:"type",headerName:"Type",sortable:!1},{minWidth:150,flex:1,field:"description",headerName:"Description",sortable:!1}],[d,c]),$=(0,R.useMemo)(()=>g.map(e=>({id:e.id,type:e.type,number:e.number,priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.shortJobDesc?.[0]?.taxonomy.name||"-"})),[g]);return(0,t.jsxs)(tc,{component:T.f,centered:!0,fullscreenBelow:600,initialWidth:800,initialHeight:560,minWidth:320,minHeight:200,sides:["right","bottom","top-left","top-right","bottom-left","bottom-right"],children:[(0,t.jsx)(C.f,{variant:"h6",sx:{paddingBottom:2,flexShrink:0},children:I?"Confirm default VAT change":"Some job finances will be affected"}),(0,t.jsxs)(tu,{children:[(0,t.jsxs)(C.f,{sx:{textAlign:"left",flexShrink:0},children:[u?(0,t.jsxs)(t.Fragment,{children:["Re-saving the customer default VAT of ",(0,t.jsx)("strong",{children:tl(i)}),". The rate itself does not change."]}):(0,t.jsxs)(t.Fragment,{children:["Changing the customer default VAT from"," ",(0,t.jsx)("strong",{children:tl(a)})," to"," ",(0,t.jsx)("strong",{children:tl(i)}),"."]})," ","Jobs that do not have a specific VAT rate set will use this customer default. Finances for the affected jobs will be updated to reflect this change."," ",(0,t.jsx)("strong",{children:"Invoices that have already been issued will not be affected by this change."})]}),v&&(0,t.jsx)(e8.f,{severity:"error",sx:{mt:2,flexShrink:0},children:"Could not load affected jobs. Cancel and try again."}),b&&(0,t.jsx)(w.f,{flex:1,alignItems:"center",justifyContent:"center",sx:{minHeight:180},children:(0,t.jsx)(_.f,{color:"secondary"})}),j&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(C.f,{sx:{fontWeight:"bold",padding:"16px 0 0 0",flexShrink:0},children:"Affected jobs:"}),(0,t.jsx)(p.f,{sx:{flex:1,minHeight:0},children:(0,t.jsx)(eh.s,{columns:S,rows:$,loading:b,totalCount:x.aggregate.count,containerHeight:"100%",...m})})]}),I&&(0,t.jsx)(p.f,{sx:{flex:1,minHeight:0,pt:1},children:(0,t.jsx)(e4.f,{imageSrc:"/static/icons/no_locations_found.svg",imageSx:{width:220,height:180},title:"No jobs affected",subtitleFirstLine:"No work order finances will be recalculated for this change.",subtitleSecondLine:"You can still confirm to save the new customer default VAT rate."})})]}),(0,t.jsxs)(tm,{direction:"row",spacing:2,justifyContent:"flex-end",children:[(0,t.jsx)(X.f,{onClick:s,color:"danger",variant:"contained",children:"Cancel"}),(0,t.jsx)(X.f,{onClick:o,color:"secondary",variant:"contained",disabled:y,children:"Confirm"})]})]})},tc=(0,ek.f)(eN.f)(e=>{let{theme:t}=e;return{display:"flex",flexDirection:"column",padding:`${t.spacing(2)} !important`,borderRadius:"8px",overflow:"hidden"}}),tu=(0,ek.f)(w.f)({flex:"1 1 auto",minHeight:0,overflow:"hidden"}),tm=(0,ek.f)(w.f)(e=>{let{theme:t}=e;return{flexShrink:0,paddingTop:t.spacing(2)}});var tf=e.i(785744),th=e.i(948574);let tp=e=>{let{customerId:r,defaultVatRate:n,onSaveComplete:a}=e,{hasRole:o}=(0,i.f)(),s=o([...th.f]),[c,u]=(0,eS.f)(),{recalcModal:m,showRecalcErrors:f}=(0,q.S)(),h=(0,b.f)(),{errors:p,handleSubmit:g,control:v}=(0,l.G)({defaultValues:{defaultVatRate:(0,tf.H)(n)},resolver:(0,d.yupResolver)(tn)}),[y,{isLoading:I}]=(0,x.f)("/customer/default-vat-rate",{queryKey:"customer-default-vat-rate",method:"POST",onError:e=>{h.show({content:`Error: ${e.message}`,severity:"error"})}}),S=async(e,n)=>{let i=!1;if(await u({sx:{zIndex:1199},content:a=>{let{onClose:o}=a;return(0,t.jsx)(td,{customerId:r,previousRate:n,nextRate:e,onConfirm:()=>{i=!0,o()},onCancel:()=>{o()}})}}),!i)return;let o=await y({body:{customerId:r,defaultVatRate:e}});if(!o)return;let s=!!o.errors?.length,l=s||"number"!=typeof o.jobsAffected?"":` ${o.jobsAffected} job${1===o.jobsAffected?"":"s"} recalculated.`;!0===o.updated?h.show({content:s?"Customer default VAT rate updated, but some job finances could not be recalculated.":`Customer default VAT rate updated successfully.${l}`,severity:s?"warning":"success"}):!1===o.updated?h.show({content:s?"This default VAT rate is already saved, but some job finances could not be recalculated.":`This default VAT rate is already saved.${l}`,severity:s?"warning":"info"}):h.show({content:s?"The request completed, but some job finances could not be recalculated. Refresh to confirm the saved rate.":"The request completed. Refresh to confirm the saved rate.",severity:"warning"}),await f(o),a()},_=async e=>{if(!s)return;let t=(0,tf.H)(e.defaultVatRate),r=(0,tf.H)(n);await S(t,r)},T=(0,tf.H)(n),$=async()=>{s&&null!==T&&await S(null,T)};return(0,t.jsxs)(w.f,{spacing:1.5,mt:3,children:[c,m,(0,t.jsx)(ey.f,{open:I,sx:{zIndex:1e5},children:(0,t.jsx)(eI.f,{sx:{padding:4},children:(0,t.jsxs)(w.f,{direction:"column",alignItems:"center",children:[(0,t.jsx)(ec.f,{color:"secondary"}),(0,t.jsx)(C.f,{variant:"h6",mt:2,fontWeight:500,children:"Please do not close this page."}),(0,t.jsx)(C.f,{variant:"h6",fontWeight:500,children:"Saving the customer default VAT rate..."})]})})}),(0,t.jsx)(C.f,{variant:"subtitle1",fontWeight:600,children:"Default VAT %"}),(0,t.jsxs)(C.f,{variant:"body2",color:"text.secondary",children:["Applied to jobs for this customer unless a job-specific VAT rate is set. Leave empty to use the standard ",to.f,"% rate."]}),(0,t.jsxs)(w.f,{spacing:.5,children:[(0,t.jsxs)(w.f,{direction:"row",spacing:1,alignItems:"center",children:[(0,t.jsx)(l.e,{name:"defaultVatRate",control:v,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(j.f,{color:"secondary",rightLabel:"%",rightLabelTypography:{fontWeight:700},sx:{width:"128px"},type:"number",inputMode:"decimal",disabled:!s,InputProps:{inputProps:{min:0,max:100,step:.01}},value:Number.isNaN(r)?"":r??"",onChange:e=>n((0,tr.H)(e)),error:!!p.defaultVatRate})}}),s&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(X.f,{size:"small",variant:"contained",color:"secondary",disabled:I,onClick:g(_),children:"Save"}),(0,t.jsx)(X.f,{size:"small",variant:"contained",color:"danger",disabled:I||null===T,onClick:$,children:"Reset"})]})]}),p.defaultVatRate?.message&&(0,t.jsx)(C.f,{variant:"caption",color:"error",children:p.defaultVatRate.message})]})]})},tg=e=>{let{defaultExpanded:n=!0,customerId:a}=e,[i,o]=(0,eS.f)(),{recalcModal:s,showRecalcErrors:l}=(0,q.S)(),d=(0,b.f)(),{data:c,refetch:u}=(0,r.t)(e2,{variables:{customerId:a}}),m=(0,tt.f)(c?.account?.vatId),[f,{isLoading:h}]=(0,x.f)("/customer/reverse-charge",{queryKey:"customer-reverse-charge",method:"POST",onCompleted:e=>{d.show({content:"Customer reverse charge updated successfully.",severity:"success"}),u(),l(e)},onError:e=>{d.show({content:`Error: ${e.message}`,severity:"error"})}}),p=async(e,r)=>{let n=!1;await o({sx:{zIndex:1199},content:e=>{let{onClose:i}=e;return(0,t.jsx)(e3,{customerId:a,isEnabling:r,onConfirm:()=>{n=!0,i()},onCancel:()=>{i()}})}}),n&&await f({body:{customerId:a,reverseCharge:r}})};return(0,t.jsxs)("div",{children:[i,s,(0,t.jsx)(ey.f,{open:h,sx:{zIndex:1e5},children:(0,t.jsx)(eI.f,{sx:{padding:4},children:(0,t.jsxs)(eM.f,{direction:"column",alignItems:"center",children:[(0,t.jsx)(ec.f,{color:"secondary"}),(0,t.jsx)(ew.f,{variant:"h6",mt:2,fontWeight:500,children:"Please do not close this page."}),(0,t.jsx)(ew.f,{variant:"h6",fontWeight:500,children:"We are recalculating your job's finances..."})]})})}),(0,t.jsxs)(K.f,{defaultExpanded:n,children:[(0,t.jsx)(Z.f,{expandIcon:(0,t.jsx)(eu.default,{}),"aria-controls":"panel1-content",id:"panel1-header",children:(0,t.jsx)(ew.f,{variant:"h6",children:"VAT settings"})}),(0,t.jsxs)(Q.f,{children:[(0,t.jsx)(ew.f,{variant:"subtitle1",fontWeight:600,mb:1,children:"Reverse charge"}),(0,t.jsx)(eo.f,{control:(0,t.jsx)(N.f,{color:"secondary",disabled:!m&&!c?.account?.reverseCharge,checked:!!c?.account?.reverseCharge,onChange:p}),label:"Apply reverse charge"}),!m&&(0,t.jsx)(e6.f,{variant:"filled",severity:"info",color:"info",sx:{mt:1},children:"A valid customer VAT ID is required to enable reverse charge."}),(0,t.jsx)(tp,{customerId:a,defaultVatRate:c?.account?.defaultVatRate??null,onSaveComplete:u},String(c?.account?.defaultVatRate??"none"))]})]})]})};var tx=e.i(732106),tb=e.i(834862);e.s(["f",0,e=>{let{type:n,accountId:s,relatedCustomerIds:l,accountRefetch:d,locationId:c,meta:m}=e,{hasRole:f}=(0,i.f)(),{authStatus:h}=(0,tb.f)(),p=(0,J.f)("(max-width: 1080px)"),g=(0,J.f)("(max-width:600px)"),x=(0,o.f)(),b=f("admin"),v="authorized"===h&&b,{data:{financial:y}={financial:{}},loading:j,refetch:I}=(0,r.t)(a,{variables:{accountId:s}}),S=m?.finance||{},{bankAccounts:_}=y,T=[{label:"Rate Type",value:S.rateType?u.O[S.rateType]:"None set"},{label:"Service Rate Labour",value:"number"==typeof S.serviceRateLabour?`${S.serviceRateLabour}%`:"None set"},{label:"Service Rate Expenses and Materials",value:"number"==typeof S.serviceRateExpenses?`${S.serviceRateExpenses}%`:"None set"},{label:"Rebate",value:"number"==typeof S.arrangementFee?`${S.arrangementFee}%`:"None set"},{label:"Approval Threshold",value:"number"==typeof S?.approvalThreshold?(0,z.f)(S?.approvalThreshold):"None set"},{label:"Spend Threshold",value:"number"==typeof S?.spendThreshold?(0,z.f)(S?.spendThreshold):"None set"},{label:"Stripe ID",value:S.stripeId||"-"},{label:"Invoice Due Date",value:S.invoiceDueDate||"-"}].map((e,t)=>({...e,id:t})),$=e=>{e.stopPropagation(),x.show({content:(0,t.jsx)(A,{accountId:s,meta:m??{},refetch:d,toggleShow:x.close}),title:"Edit overview"})};return j?(0,t.jsx)(w.f,{alignItems:"center",justifyContent:"center",height:"100%",width:"100%",children:(0,t.jsx)(ec.f,{color:"secondary"})}):(0,t.jsxs)(w.f,{spacing:3,children:[(0,t.jsx)(w.f,{children:(0,t.jsx)(tx.f,{type:n,accountId:[s,...l??[]],locationId:c,columnVisibility:{xeroSync:v,accountName:v,accountType:v,xeroStatus:v,xeroReference:v,balance:!0},filterVisibility:{dateType:b},showAddButtons:!0,showTotalChips:!0,showCSVdownload:!0,showFilters:!0,showXeroBulkSync:v,tableContainerMaxHeight:g?"682px":"530px"})}),f("admin")&&(0,t.jsxs)(w.f,{direction:"row",flexWrap:"wrap",width:"100%",gap:4,children:[(0,t.jsxs)(w.f,{width:"customer"!==n||p?"100%":"calc(50% - 16px)",gap:3,children:["customer"===n&&(0,t.jsxs)(K.f,{defaultExpanded:!0,children:[(0,t.jsxs)(Z.f,{children:[(0,t.jsx)(C.f,{variant:"h6",children:"Overview"}),b&&(0,t.jsx)(()=>(0,t.jsx)(w.f,{direction:"row",alignItems:"center",justifyContent:"flex-end",width:"100%",children:(0,t.jsx)(X.f,{color:"secondary",variant:"contained",onClick:$,children:"Edit"})}),{})]}),(0,t.jsx)(Q.f,{children:(0,t.jsx)(ee.f,{columns:[{field:"label",headerName:"",sortable:!1,minWidth:320},{field:"value",headerName:"",sortable:!1}],rows:T,hideHeader:!0})})]}),(0,t.jsx)(ed,{accountId:s,data:_,edit:b,refetch:()=>{d(),I()}})]}),"customer"===n&&(0,t.jsx)(w.f,{width:p?"100%":"calc(50% - 16px)",children:(0,t.jsx)(Y,{accountId:s,locationId:c,edit:b,meta:m??{},offCanvas:x,refetch:d})})]}),f("admin")&&"supplier"===n&&(0,t.jsx)(eH,{supplierId:s}),f("admin")&&"supplier"===n&&(0,t.jsx)(eE,{supplierId:s}),f("admin")&&"customer"===n&&(0,t.jsx)(tg,{customerId:s}),f("admin")&&"customer"===n&&(0,t.jsx)(e1,{customerId:s})]})}],162854)},51196,152658,e=>{"use strict";var t=e.i(159080);let r=t.f`
  mutation AddBankAccount($objects: [BankAccount_insert_input!]!) {
    insert_BankAccount(objects: $objects) {
      returning {
        id
        stripeId
        accountNumber
        routingNumber
        bic
        iban
        status
        createdAt
      }
    }
  }
`,n=t.f`
  mutation UpdateBankAccount($id: Int!, $changes: BankAccount_set_input) {
    update_BankAccount_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`;e.s(["R",0,r,"b",0,n],51196);var a=e.i(426778);let i=(0,a.t)().shape({bank:(0,a.x)().required(),accountNumber:(0,a.x)().required(),bic:(0,a.x)().required(),iban:(0,a.x)().required(),routingNumber:(0,a.x)().required(),showInInvoice:(0,a.g)()});e.s(["f",0,i],152658)},328186,104050,e=>{"use strict";var t=e.i(159080);let r=t.f`
  query GetNextJob($locationId: Int, $now: timestamptz!) {
    nextJob: Job(
      where: {
        type: { _eq: "ppm" }
        status: { _nin: ["closed", "canceled"] }
        locationId: { _eq: $locationId }
        timingStart: { _gt: $now }
        Compliance: { type: { _eq: "location" }, locationId: { _eq: $locationId } }
      }
      order_by: { timingStart: asc }
      limit: 1
    ) {
      id
      number
      title
      status
      scheduledAt
    }
  }
`,n=t.f`
  query GetTotalCompliancesBySupplier(
    $type: compliance_type
    $locationId: Int
    $supplierId: Int
    $now: date
  ) {
    total: Compliance_aggregate(
      where: {
        type: { _eq: $type }
        status: { _eq: "active" }
        locationId: { _eq: $locationId }
        supplierId: { _eq: $supplierId }
      }
    ) {
      aggregate {
        count
      }
    }
    overdueTotal: Compliance_aggregate(
      where: {
        type: { _eq: $type }
        status: { _eq: "active" }
        locationId: { _eq: $locationId }
        supplierId: { _eq: $supplierId }
        expiryDate: { _lte: $now }
      }
    ) {
      aggregate {
        count
      }
    }
  }
`,a=t.f`
  query GetTotalCompliances(
    $type: compliance_type
    $locationId: Int
    $customerId: Int
    $now: date
  ) {
    total: Compliance_aggregate(
      where: {
        type: { _eq: $type }
        status: { _eq: "active" }
        locationId: { _eq: $locationId }
        customerId: { _eq: $customerId }
      }
    ) {
      aggregate {
        count
      }
    }
    overdueTotal: Compliance_aggregate(
      where: {
        type: { _eq: $type }
        status: { _eq: "active" }
        locationId: { _eq: $locationId }
        customerId: { _eq: $customerId }
        expiryDate: { _lte: $now }
      }
    ) {
      aggregate {
        count
      }
    }
  }
`,i=t.f`
  query GetComplianceSpend($locationId: Int!) {
    totals: getComplianceTotals(locationId: $locationId) {
      ltmTotal
      ytdTotal
    }
  }
`;e.s(["q",0,i,"O",0,r,"B",0,a,"Z",0,n],328186);var o=e.i(494575);e.s(["f",0,e=>e>=80?o.f.COLOUR.success:e<80&&e>=50?o.f.COLOUR.info:o.f.COLOUR.warning],104050)},986846,e=>{"use strict";var t=e.i(391398),r=e.i(740472),n=e.i(645691),a=e.i(813843),i=e.i(115871),o=e.i(539117),s=e.i(901004),l=e.i(738251),d=e.i(514707),c=e.i(494575),u=e.i(362537),m=e.i(879436);let f="The last 12 months";r.J.register(r.i,r.z,r.h,r.Z,r.W,r.E);let h=(0,d.f)(a.f)`
  background-color: #fff;
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;
  padding: 1rem 1.5rem;
`;e.s(["f",0,e=>{let r,{invoicesTotalByMonths:d,selectedYear:p,entity:g,setSelectedYear:x}=e,b=(()=>{let e=[];for(let t=0;t<=4;t++)e.push((0,u.default)().subtract(t,"years").year().toString());return[f,...e]})(),v=(e=>{if(e===f){let e=new Date,t=[];for(let r=11;r>=0;r--){let n=new Date(e.getFullYear(),e.getMonth()-r,1),a=(n.getMonth()+1).toString().padStart(2,"0"),i=n.getFullYear().toString();t.push(`${a}.${i}`)}return t}return e?Array.from({length:12},(t,r)=>`${(r+1).toString().padStart(2,"0")}.${e}`):[]})(p),y=(r=v.map(e=>d[e]??0),{labels:v,datasets:[{label:"The total amount spent",data:r,backgroundColor:c.f.COLOUR.secondary}]});return(0,t.jsxs)(h,{children:[(0,t.jsxs)(a.f,{direction:"row",justifyContent:"space-between",alignItems:"center",width:"100%",flexWrap:"wrap",gap:2,children:[(0,t.jsx)(i.f,{typography:"h6",color:"text.primary",children:"supplier"===g?"Revenues":"Total spend"}),(0,t.jsx)(o.f,{value:p,onChange:e=>x(e.target.value),onClick:e=>e.stopPropagation(),size:"small",variant:"standard",color:"secondary",sx:{width:160},children:b.map(e=>(0,t.jsx)(s.f,{value:e,children:e},e))})]}),(0,t.jsx)(a.f,{children:(0,t.jsx)(a.f,{columnGap:2,sx:{width:"100%"},children:(0,t.jsx)(l.f,{sx:{width:"100%",height:300},children:(0,t.jsx)(n.e,{data:y,options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{callbacks:{label:function(e){return`Amount: ${(0,m.f)(e.raw)}`}}}},scales:{y:{beginAtZero:!0,ticks:{stepSize:1}}}}})})})})]})}],986846)},714467,862152,e=>{"use strict";var t=e.i(391398),r=e.i(740472),n=e.i(645691),a=e.i(813843),i=e.i(115871),o=e.i(539117),s=e.i(901004),l=e.i(738251),d=e.i(514707),c=e.i(494575),u=e.i(362537);let m="The last 12 months",f=()=>{let e=[];for(let t=0;t<=4;t++)e.push((0,u.default)().subtract(t,"years").year().toString());return[m,...e]},h=e=>{if(e===m){let e=new Date,t=[];for(let r=11;r>=0;r--){let n=new Date(e.getFullYear(),e.getMonth()-r,1),a=(n.getMonth()+1).toString().padStart(2,"0"),i=n.getFullYear().toString();t.push(`${a}.${i}`)}return t}return e?Array.from({length:12},(t,r)=>`${(r+1).toString().padStart(2,"0")}.${e}`):[]},p=(e,t,r)=>{let n=r.map(t=>e[t]??0),a=r.map(e=>t[e]??0);return{labels:r,datasets:[{label:"Reactive jobs",data:n,backgroundColor:c.f.COLOUR.secondary},{label:"PPM jobs",data:a,backgroundColor:c.f.COLOUR.muiLightGray}]}},g=()=>({responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!0,position:"top"},tooltip:{callbacks:{label:function(e){let t=e.dataset.label||"";return`${t}: ${e.raw}`}}}},scales:{y:{beginAtZero:!0,ticks:{stepSize:1}}}});e.s(["y",0,m,"N",0,g,"t",0,e=>{if(e===m){let e=(0,u.default)().endOf("day").toISOString();return{startDate:(0,u.default)().subtract(11,"months").startOf("month").toISOString(),endDate:e}}let t=parseInt(e,10);return{startDate:(0,u.default)().year(t).startOf("year").toISOString(),endDate:(0,u.default)().year(t).endOf("year").toISOString()}},"i",0,h,"O",0,f,"b",0,p],862152),r.J.register(r.i,r.z,r.h,r.Z,r.W,r.E);let x=(0,d.f)(a.f)`
  background-color: #fff;
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;
  padding: 1rem 1.5rem;
`;e.s(["f",0,e=>{let{reactiveJobsCountByMonths:r,ppmJobsCountByMonths:d,selectedYear:c,setSelectedYear:u}=e,m=f(),b=p(r,d,h(c)),v=g();return(0,t.jsxs)(x,{children:[(0,t.jsx)(a.f,{direction:"row",justifyContent:"space-between",alignItems:"center",width:"100%",flexWrap:"wrap",gap:2,children:(0,t.jsxs)(a.f,{direction:"row",justifyContent:"space-between",alignItems:"center",width:"100%",gap:2,children:[(0,t.jsx)(i.f,{typography:"h6",color:"text.primary",children:"Bookings per month"}),(0,t.jsx)(o.f,{value:c,onChange:e=>u(e.target.value),onClick:e=>e.stopPropagation(),size:"small",variant:"standard",color:"secondary",sx:{width:160},children:m.map(e=>(0,t.jsx)(s.f,{value:e,children:e},e))})]})}),(0,t.jsx)(a.f,{children:(0,t.jsx)(a.f,{columnGap:2,sx:{width:"100%"},children:(0,t.jsx)(l.f,{sx:{width:"100%",height:300},children:(0,t.jsx)(n.e,{data:b,options:v})})})})]})}],714467)},681700,201609,642546,e=>{"use strict";var t,r=e.i(391398),n=e.i(432171),a=e.i(159080);let i=a.f`
  query GetNotes($entity: String!, $entityId: Int!, $limit: Int, $offset: Int) {
    note: Note(
      where: { entity: { _eq: $entity }, entityId: { _eq: $entityId } }
      order_by: { createdAt: desc }
      limit: $limit
      offset: $offset
    ) {
      accountId
      comments
      createdAt
      id
      userId
      user: User {
        nameFirst
        nameLast
      }
    }
  }
`,o=a.f`
  mutation AddNote(
    $accountId: Int
    $comments: String
    $entity: String
    $entityId: Int
    $userId: Int
  ) {
    insert_Note(
      objects: {
        accountId: $accountId
        comments: $comments
        entity: $entity
        entityId: $entityId
        userId: $userId
      }
    ) {
      returning {
        id
        comments
      }
    }
  }
`,s=a.f`
  mutation UpdateNote($id: Int!, $change: Note_set_input) {
    update_Note_by_pk(pk_columns: { id: $id }, _set: $change) {
      id
      comments
    }
  }
`;var l=e.i(422411),d=e.i(424894),c=e.i(813843),u=e.i(115871),m=e.i(652148),f=e.i(426778);let h=(0,f.t)().shape({comments:(0,f.x)().required()});var p=e.i(776204),g=e.i(21557),x=e.i(594301);let b=e=>{let{defaultValues:t,refetchQueries:n,noteId:a,entity:i,entityId:f,close:b}=e,y=(0,g.f)(),{user:j}=(0,x.f)(),{errors:I,handleSubmit:w,register:C}=(0,l.G)({defaultValues:{...t},resolver:(0,d.yupResolver)(h)}),[S]=(0,p.f)(o,{refetchQueries:n,onCompleted:()=>{y.show({content:"Note added successfully",severity:"success"}),b()},onError:e=>{y.show({content:`Error: ${e.message}`,severity:"error"})}}),[_]=(0,p.f)(s,{refetchQueries:n,onCompleted:()=>{y.show({content:"Note updated successfully",severity:"success"}),b()},onError:e=>{y.show({content:`Error: ${e.message}`,severity:"error"})}}),T=async e=>{a?await _({variables:{id:a,change:{...e,accountId:j.accountId,userId:j.id}}}):await S({variables:{accountId:j.accountId,comments:e.comments,entity:i,entityId:f,userId:j.id}})};return(0,r.jsx)("form",{id:"offCanvasForm",onSubmit:w(T),children:(0,r.jsxs)(c.f,{marginBottom:3,children:[(0,r.jsx)(u.f,{sx:{...v.title,marginBottom:2},children:"Title"}),(0,r.jsx)(m.f,{fullWidth:!0,multiline:!0,rows:4,variant:"filled",color:"secondary",placeholder:"Comments",name:"comments",inputRef:C,error:!!I.comments,helperText:I.comments?.message})]})})},v={title:{fontSize:"16px",fontWeight:300,marginBottom:"15px",color:"gray"}};var y=e.i(74633),j=e.i(362537),I=e.i(497844),w=e.i(285835);let C=e=>{let{note:t=[],loading:n,handleClick:a,userId:i,reference:o}=e,s=[{field:"comments",headerName:"Title",flex:1,sortable:!1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(c.f,{direction:"row",overflow:"auto",height:"100%",paddingTop:2,children:(0,r.jsx)(c.f,{overflow:"auto",children:(0,r.jsx)(w.f,{maxLength:10,children:t.comments})})})}},{field:"user",headerName:"By",flex:1,sortable:!1},{field:"date",headerName:"Created",flex:1,sortable:!1},{field:"actions",headerName:"",width:50,sortable:!1,renderCell:e=>{let{row:t}=e;return i===t.userId?(0,r.jsx)(I.f,{actions:[{icon:"edit",onClick:e=>{e.stopPropagation(),a(e,t)},tooltip:"Edit"}]}):null}}];return(0,r.jsx)(y.s,{...o,columns:s,loading:n,rows:t.map(e=>({id:e.id,userId:e.userId,comments:e.comments,user:`${e.user?.nameFirst} ${e.user?.nameLast}`,date:(0,j.default)(e.createdAt).format("DD/MM/YYYY"),actions:""})),autoHeight:!0})};var S=e.i(411331),_=e.i(871931),T=e.i(760981),$=e.i(302966),N=e.i(886779),k=e.i(356119),R=e.i(747112),q=e.i(280445),A=e.i(755548),P=e.i(122965);let D=(0,q.f)(_.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`;e.s(["f",0,e=>{let{entity:t,entityId:a,title:o="Note"}=e,s=(0,S.f)(),{user:l}=(0,x.f)(),{reference:d,pagination:c}=(0,P.f)({initialSort:[{item:"createdAt",order:"desc"}]}),{loading:u,data:{note:m}={note:[]}}=(0,n.t)(i,{variables:{entity:t,entityId:a,...c},skip:!a}),f=(e,n)=>{e.preventDefault(),e.stopPropagation();let i={...n};s.show({content:(0,r.jsx)(b,{defaultValues:i,noteId:n?.id,entity:t,entityId:a,close:s.close,refetchQueries:["GetNotes"]}),title:n?.id?"Edit note":"Add note"})};return(0,r.jsxs)(D,{defaultExpanded:!0,children:[(0,r.jsx)($.f,{expandIcon:(0,r.jsx)(R.f,{}),children:(0,r.jsx)(N.f,{direction:"row",alignItems:"center",justifyContent:"space-between",width:"100%",pr:1,children:(0,r.jsx)(k.f,{typography:"h6",children:o})})}),(0,r.jsxs)(T.f,{sx:{pt:0},children:[(0,r.jsx)(C,{note:m,reference:d,loading:u,handleClick:f,userId:l.id}),(0,r.jsx)(()=>(0,r.jsx)(N.f,{width:"100%",pt:2,justifyContent:"center",alignItems:"center",children:(0,r.jsx)(A.f,{variant:"contained",color:"secondary",onClick:e=>f(e),size:"small",children:"Add"})}),{})]})]})}],681700);var W=e.i(191788),E=e.i(203828),L=e.i(472552),F=e.i(443103),M=e.i(88152),O=e.i(76381),V=e.i(891723),B=e.i(877341),J=e.i(890350);let H=`
  id
  invoiceNumber
  type
  number
  status
  description
  reference
  timingStart
  scheduledAt
  createdAt
  onSiteTimingEnd
  jobReportTimingEnd
  quoteReturnedTimingEnd
  slaId
  tags: Taxonomy(
    where: {
      entity: { _eq: "Job" }
      Taxonomy: { status: { _eq: "active" }, type: { _eq: "tags" } }
    }
  ) {
    id
    createdAt
    meta
    tag: Taxonomy {
      id
      name
      meta: clientMeta
      type
    }
  }
  invoiceNumber
  customer: Customer {
    id
    name
  }
  supplier: Supplier {
    id
    name
  }
  location: Location {
    id
    name
    manager: Manager {
      id
      fullName
    }
  }
  sublocation: Sublocation {
    id
    name
  }
  sla: SLA {
    name
  }
  manager: Manager {
    fullName
    nameLast
    nameFirst
    id
  }
  service: Service {
    id
    name
  }
`,U=a.f`
  query GetFinancialJob($where: Job_bool_exp, $limit: Int, $offset: Int, $order: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $order) {
      amountOutstanding
      revenue
      customerTotal: customerFinances(path: "amountInfo.total")
      supplierTotal: supplierFinances(path: "amountInfo.total")
      customerVatTotal: customerFinances(path: "amountInfo.vatTotal")
      supplierVatTotal: supplierFinances(path: "amountInfo.vatTotal")
      customerExpensesTotal: customerFinances(path: "expensesInfo.expensesTotal")
      supplierExpensesTotal: supplierFinances(path: "expensesInfo.expensesTotal")
      customerRebateAmount: customerFinances(path: "rebate.amount")
      ${H}
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,G=a.f`
  query GetFinancialJobCustomer($where: Job_bool_exp, $limit: Int, $offset: Int, $order: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $order) {
      amountOutstanding
      customerTotal
      customerVatTotal
      customerExpensesTotal
      ${H}
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,z=a.f`
  query GetFinancialJobSupplier($where: Job_bool_exp, $limit: Int, $offset: Int, $order: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $order) {
      amountOutstandingSupplier
      supplierTotal
      ${H}
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,Y=["GetFinancialJob","GetFinancialJobCustomer","GetFinancialJobSupplier"];var K=e.i(948574),Q=e.i(498681),Z=e.i(218659),X=e.i(529422),ee=e.i(60903),et=e.i(951510),er=e.i(879436),en=e.i(938504);let ea=e=>void 0!==e&&Number.isFinite(Number(e))?(0,er.f)(e):"-",ei=function(e,t){let{numberPrefix:r,numberSuffix:n,omitFinancialColumnsFromExport:a=!1}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i="customer"===t||"tenant"===t,o="supplier"===t;return e.map(e=>{let t=e.manager?`${e.manager.nameFirst} ${e.manager.nameLast}`:"Unassigned",s=e.scheduledAt?(0,en.f)(e.scheduledAt,!0):e.timingStart?(0,en.f)(e.timingStart,!0):"-",l=[r,e.number,n].filter(Boolean).join(" "),d=e.customerRebateAmount>0?e.customerVatTotal-e.customerRebateAmount-e.supplierTotal:e.customerTotal-e.supplierTotal;return o?{id:l,type:e.type,invoiceNumber:e.invoices?.[0]?.invoiceNumber||"-",priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.description||"-",location:e.location?.name||"-",sublocation:e.sublocation?.name||"-",scheduleDate:s,created:(0,en.f)(e.createdAt),status:e.status}:i?{id:l,type:e.type,invoiceNumber:e.invoices?.[0]?.invoiceNumber||"-",ref:e.reference,...a?{}:{jobTotal:ea(e.customerVatTotal),expensesAmountCustomer:ea(e.customerExpensesTotal)},priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.description||"-",manager:t,location:e.location?.name||"-",sublocation:e.sublocation?.name||"-",scheduleDate:s,created:(0,en.f)(e.createdAt),status:e.status}:{id:l,type:e.type,invoiceNumber:e.invoices?.[0]?.invoiceNumber||"-",ref:e.reference,...a?{}:{jobTotal:ea(e.customerVatTotal),expensesAmountCustomer:ea(e.customerExpensesTotal),supplierAmount:ea(e.supplierVatTotal),expensesAmountSupplier:ea(e.supplierExpensesTotal),revenue:ea(d)},priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.description||"-",manager:t,location:e.location?.name||"-",sublocation:e.sublocation?.name||"-",supplier:e.supplier?.name||"-",scheduleDate:s,created:(0,en.f)(e.createdAt),status:e.status}})};var eo=e.i(93198);e.i(167241);var es=e.i(256829),el=e.i(360364),ed=e.i(624841),ec=e.i(799083),eu=e.i(152078),em=e.i(683125),ef=e.i(740790),eh=e.i(514707),ep=e.i(722394),eg=e.i(10945),ex=e.i(824451),eb=e.i(655477);let ev={customerId:null,endDate:null,slaId:null,locationId:null,sublocationId:null,managerId:null,tags:null,startDate:null,status:null,supplierId:null,userId:null,customerManager:null,customerManagerId:null,locationManager:null,locationManagerId:null,showCanceled:!1,q:null,id:null,meta:null,jobNumber:null,invoiceNumber:null,isChangedStatusSelect:null,noAssignToMeFilter:null},ey=e=>{let{filters:t,defaultFilters:r}=e,n=[];return(t.q||r.q)&&n.push({_or:[{reference:{_ilike:t.q||r.q}},{title:{_ilike:t.q||r.q}},{number:{_ilike:t.q||r.q}},{Invoices:{invoiceNumber:{_ilike:t.q||r.q}}}]}),(t.startDate||t.endDate||r.startDate||r.endDate)&&n.push({_or:[{_and:[{timingStart:{_gte:t.startDate||r.startDate}},{timingStart:{_lte:t.endDate||r.endDate}}]},{_and:[{scheduledAt:{_gte:t.startDate||r.startDate}},{scheduledAt:{_lte:t.endDate||r.endDate}}]}]}),(t.status?.length||r.status?.length)&&n.push({status:{_in:t.status||r.status}}),(t.customerId||r.customerId)&&n.push({customerId:{_eq:t.customerId||r.customerId}}),(t.supplierId||r.supplierId)&&n.push({supplierId:{_eq:t.supplierId||r.supplierId}}),(t.managerId||r.managerId)&&n.push({managerId:{_eq:t.managerId||r.managerId}}),(t.locationId||r.locationId)&&n.push({locationId:{_eq:t.locationId||r.locationId}}),(t.sublocationId||r.sublocationId)&&n.push({sublocationId:{_eq:t.sublocationId||r.sublocationId}}),(t.locationManagerId||r.locationManagerId)&&n.push({Location:{managerId:{_eq:t.locationManagerId||r.locationManagerId}}}),(t.userId||r.userId)&&n.push({_or:[{customerUserId:{_eq:t.userId||r.userId}},{supplierUserId:{_eq:t.userId||r.userId}}]}),(t.tags||r.tags)&&n.push({Taxonomy:{_and:[{entity:{_eq:"Job"}},{Taxonomy:{status:{_eq:"active"},_and:[{id:{_in:t.tags||r.tags}},{type:{_eq:"tags"}}]}}]}}),(t.showCanceled??r.showCanceled)||n.push({status:{_neq:"canceled"}}),{type:{_in:["reactive","ppm"]},_and:n}},ej=(e,t)=>t?e.map(e=>{if("amountOutstanding"in e){let{amountOutstanding:t}=e;return{amountOutstandingSupplier:t}}return e}):e;e.s(["P",0,ev,"m",0,ej,"N",0,ey],201609);var eI=e.i(827010),ew=e.i(851123);let eC=e=>{let{open:t=!1,close:n=()=>{},filterType:a="",setFilters:i=()=>{},initialFilters:o={...ev,filterType:""},filtersVisibilityModel:s={}}=e,{hasRole:d,user:u}=(0,x.f)(),{query:f}=(0,E.useRouter)(),[h,p]=(0,eg.f)({key:`form_data_issues_${a}`,initialValue:{...ev}}),{control:g,handleSubmit:b,register:v,reset:y,watch:j,getValues:I}=(0,l.G)({defaultValues:h}),w=j("locationId"),{customerValues:C,userValues:S,supplierValues:_,slaValues:T,sublocationValues:$,customerManagerValues:N,locationManagerValues:k,propertyValues:R}=(e=>{let{initialFilters:t,locationIdWatch:r}=e,{user:n}=(0,x.f)(),[a,i]=(0,W.useState)(""),[o,s]=(0,W.useState)(""),[l,d]=(0,W.useState)(""),[c,u]=(0,W.useState)(""),[m,f]=(0,W.useState)(""),[h,p]=(0,W.useState)(""),[g,b]=(0,W.useState)(""),[v,y]=(0,W.useState)(""),[j,{loading:I,data:{items:w}={items:[]}}]=(0,B.f)(eI.Q,{fetchPolicy:"network-only",variables:{accountId:n.accountId,limit:50,offset:0,q:""!==l?`%${l}%`:null}}),[C,{loading:S,data:{items:_}={items:[]}}]=(0,B.f)(eI.k,{fetchPolicy:"network-only",variables:{adminId:n.adminId,subtype:"reactive",limit:50,offset:0,q:""!==h?`%${h}%`:null}}),[T,{loading:$,data:{items:N}={items:[]}}]=(0,B.f)(eI.r,{variables:{limit:50,offset:0,q:""!==c?`%${c}%`:null}}),[k,{loading:R,data:{items:q}={items:[]}}]=(0,B.f)(ew.j,{variables:{where:{status:{_eq:"active"},Account_Locations:{accountId:{_eq:t.customerId}},name:{_ilike:""!==m?`%${m}%`:null}},limit:50,offset:0}}),[A,{loading:P,data:{items:D}={items:[]}}]=(0,B.f)(eI.j,{variables:{locationId:r?.value,limit:50,offset:0,q:""!==g?`%${g}%`:null}}),[E,{loading:L,data:{items:F}={items:[]}}]=(0,B.f)(eI.U,{variables:{where:{type:{_eq:"supplier"},name:{_ilike:""!==v?`%${v}%`:null}},limit:50,offset:0}}),[M,{data:{items:O}={items:[]},loading:V}]=(0,B.f)(eI.O,{variables:{accountId:n.accountId,limit:50,offset:0,q:""!==a?`%${a}%`:null}}),[J,{data:{items:H}={items:[]},loading:U}]=(0,B.f)(eI.Q,{variables:{accountId:n.adminId,limit:50,offset:0,q:""!==o?`%${o}%`:null}});return{customerManagerValues:{loading:V,onOpen:()=>M(),options:O,onSearchChange:i},locationManagerValues:{loading:U,onOpen:()=>J(),options:H,onSearchChange:s},userValues:{loading:I,onOpen:()=>j(),options:w,onSearchChange:d},customerValues:{loading:$,onOpen:()=>T(),options:N,onSearchChange:u},propertyValues:{loading:R,onOpen:()=>k(),options:q,onSearchChange:f},slaValues:{loading:S,onOpen:()=>C(),options:_,onSearchChange:p},sublocationValues:{loading:P,onOpen:()=>A(),options:D,onSearchChange:b},supplierValues:{loading:L,onOpen:()=>E(),options:F,onSearchChange:y}}})({initialFilters:o,locationIdWatch:w});(0,W.useEffect)(()=>{let e={filterType:o.filterType,customerId:h?.customerId?.value||null,endDate:h?.endDate||null,slaId:h?.slaId?.map(e=>{let{value:t}=e;return t})||null,locationId:h?.locationId?.value||null,sublocationId:h?.sublocationId?.value||null,managerId:h?.managerId?u.id:null,tags:h?.tags?.map(e=>{let{value:t}=e;return t})||null,startDate:h?.startDate||null,status:h?.status&&h?.status?.length>0?h.status.map(e=>{let{value:t}=e;return t}):null,supplierId:h.supplierId?.value||null,userId:h?.userId?.value||null,customerManagerId:h?.customerManager?.value||null,locationManagerId:h?.locationManager?.value||null,showCanceled:h?.showCanceled??!1,q:h?.q?`%${h.q}%`:null,id:h?.q&&"id"in o&&/^\d+$/.test(h.q)?Number(h.q):null,meta:h?.q&&"meta"in o&&/^\d+$/.test(h.q)?{invoiceNumbers:[h.q]}:null,jobNumber:h?.q&&"jobNumber"in o&&/^\d+$/.test(h.q)?String(h.q):null,invoiceNumber:h?.q&&"jobNumber"in o&&/^\d+$/.test(h.q)?Number(h.q):null,isChangedStatusSelect:!!h.status?.length||null};y({...h}),i(e)},[h,o,y,i,u.id]);let q=e=>{let t=!0;return e in s&&!s[e]&&(t=!1),t};return(0,r.jsx)(e_,{keepMounted:!0,open:t,onClose:n,sx:eS.modal,children:(0,r.jsx)("form",{onSubmit:b(()=>{try{let e=I();p(e)}finally{n()}}),children:(0,r.jsx)(eT,{children:(0,r.jsxs)(ef.f,{container:!0,rowSpacing:2,columnSpacing:2,children:[(0,r.jsx)(ef.f,{item:!0,xs:12,children:(0,r.jsx)(m.f,{fullWidth:!0,variant:"standard",color:"secondary",label:"Search...",name:"q",inputRef:v})}),q("status")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"status",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(ex.f,{value:t||[],onChange:(e,t)=>n(t),multiple:!0,limitTags:1,label:"Select status",options:(0,et.D)(f.show),variant:"standard",color:"secondary",fullWidth:!0})}})}),d(["supplier",...K.z])&&q("user")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"userId",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(ex.f,{...S,value:t,onChange:(e,t)=>n(t),label:"Select user",variant:"standard",color:"secondary",fullWidth:!0})}})}),d("admin")&&q("tags")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(eb.f,{control:g})}),d("admin")&&q("customer")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"customerId",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(ex.f,{...C,value:t,onChange:(e,t)=>n(t),label:"Select customer",variant:"standard",color:"secondary",fullWidth:!0})}})}),d(["admin","customer"])&&q("location")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"locationId",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(ex.f,{...R,value:t,onChange:(e,t)=>n(t),label:"Select location",variant:"standard",color:"secondary",fullWidth:!0})}})}),d("admin")&&q("supplier")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"supplierId",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(ex.f,{..._,value:t,onChange:(e,t)=>n(t),label:"Select supplier",variant:"standard",color:"secondary",fullWidth:!0})}})}),q("sla")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"slaId",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(ex.f,{...T,multiple:!0,limitTags:1,value:t||[],onChange:(e,t)=>n(t),label:"Select priority",variant:"standard",color:"secondary",fullWidth:!0})}})}),w&&d("admin")&&q("sublocation")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"sublocationId",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(ex.f,{...$,value:t,onChange:(e,t)=>n(t),label:"Select sublocation",variant:"standard",color:"secondary",fullWidth:!0})}})}),d([...K.f,...K.G])&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"locationManager",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(ex.f,{...k,value:t,onChange:(e,t)=>n(t),color:"secondary",variant:"standard",label:"Select location manager",fullWidth:!0})}})}),(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"startDate",control:g,render:e=>(0,r.jsx)(e$,{...e,label:"Start date",slotProps:{textField:{variant:"standard"}}})})}),(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"endDate",control:g,render:e=>(0,r.jsx)(e$,{...e,label:"End date",slotProps:{textField:{variant:"standard"}}})})}),d([...K.f])&&q("customerManager")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"customerManager",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(ex.f,{...N,value:t,onChange:(e,t)=>n(t),color:"secondary",variant:"standard",label:"Select account manager",fullWidth:!0})}})}),d([...K.f,...K.z,...K.Q])&&q("manager")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"managerId",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(eu.f,{control:(0,r.jsx)(ec.f,{color:"secondary",checked:t,onChange:e=>n(e.target.checked)}),label:"Assigned to me"})}})}),(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"showCanceled",control:g,render:e=>{let{value:t,onChange:n}=e;return(0,r.jsx)(eu.f,{control:(0,r.jsx)(ec.f,{color:"secondary",checked:t,onChange:e=>n(e.target.checked)}),label:"Include canceled jobs"})}})}),(0,r.jsxs)(c.f,{width:"100%",direction:"row",justifyContent:"flex-end",spacing:2,sx:eS.bottomButtons,children:[(0,r.jsx)(A.f,{variant:"contained",color:"danger",onClick:()=>void(p({...ev}),n()),children:"Cancel"}),(0,r.jsx)(A.f,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})]})})})})},eS={modal:{width:"40%"},bottomButtons:{marginTop:"20px"}},e_=(0,eh.f)(em.f)(()=>({display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"})),eT=(0,eh.f)(M.f)(()=>({padding:"24px",maxWidth:"700px",maxHeight:"100vh",overflowY:"scroll"})),e$=(0,eh.f)(ep.f)(()=>({"&.MuiFormControl-root.MuiTextField-root":{width:"100%"}}));var eN=((t=eN||{}).Service="{'Service': {'name': 'ORDER'}}",t.SLA="{'SLA': {'name': 'ORDER'}}",t.Customer="{'Customer': {'name': 'ORDER'}}",t.Location="{'Location': {'name': 'ORDER'}}",t.LocationManager="{'Location': {'Manager': {'fullName': 'ORDER'}}}",t.Supplier="{'Supplier': {'name': 'ORDER'}}",t);let ek={width:"100%",height:"100%"},eR={padding:"16px 0px",height:"calc(80vh - 22px)"},eq={fontWeight:600,marginBottom:"15px"};e.s(["f",0,e=>{let{initialFilters:t,defaultFilters:a={},filtersVisibilityModel:i,columnVisibilityModel:o={}}=e,{user:s,hasRole:l}=(0,x.f)(),d=(0,Q.f)(),m=(0,g.f)(),f=d.admin.jobSetting?.jobNumberPrefix||"",h=d.admin.jobSetting?.jobNumberSuffix||"",{pathname:p}=(0,E.useRouter)(),[b,v]=(0,W.useState)(!1),[w,C]=(0,W.useState)({...t}),S=(0,eo.r)(),_=l("admin_user"),T=s.accountType===J.d.SUPPLIER,$=d.hasUserModule("finances"),N=(0,W.useMemo)(()=>(e=>{switch(e){case J.d.ADMIN:return U;case J.d.SUPPLIER:return z;default:return G}})(s.accountType),[s.accountType]),k=l("admin")&&!_||l("customer")&&(!l("customer_user")||$)||_&&$,R=l("admin")&&!_||l(["supplier_owner","supplier_manager","supplier_user"])||l("supplier_contractor")&&$||_&&$,q=l("admin")&&(!_||$),D=_&&!$,{reference:H,pagination:er,order:en}=(0,P.f)(),ea=(0,W.useMemo)(()=>ey({filters:w,defaultFilters:a}),[w,a]),ec=(0,W.useMemo)(()=>ej(en,T),[T,en]),{data:{jobs:eu,meta:em}={jobs:[],meta:{aggregate:{totalCount:0}}},loading:ef}=(0,n.t)(N,{variables:{where:ea,...er,order:ec}}),[eh,{loading:ep}]=(0,B.f)(N),eg=async()=>{let{data:e,error:t}=await eh({variables:{where:ea,order:ec}});if(t||!e)return void m.show({content:"Error exporting work orders",severity:"error"});let r=ei(e.jobs,s.accountType,{numberPrefix:f,numberSuffix:h,omitFinancialColumnsFromExport:D}),n=e.jobs[0]?.id||"New-report",a="data:application/octet-stream,"+encodeURIComponent(L.default.unparse(r,{escapeFormulae:/^[=+@\t\r]/}));(0,ee.f)(a,`${n}-work-orders.csv`)},ex=(0,W.useCallback)(e=>{E.default.push(`/dashboard/issues/manage?id=${e.number}`)},[]),eb=(0,W.useCallback)(e=>{e?.number&&E.default.push(`/dashboard/issues/view?id=${e.number}`)},[]),ev=(0,W.useCallback)(e=>l("admin")?[{icon:"info",tooltip:"Info",onClick:()=>eb(e)},{icon:"edit",tooltip:"Edit",onClick:()=>ex(e)}]:[{icon:"info",tooltip:"Info",onClick:()=>eb(e)}],[eb,ex,l]),eI=(0,W.useMemo)(()=>[{headerName:"Job ID",field:"number",sortable:!0,flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(X.f,{id:t.id,number:t.number,openCanvas:!0,type:t.type,numberPrefix:f,numberSuffix:h})}},{headerName:"Invoice number",field:"invoiceNumber",sortable:!0,flex:1,minWidth:100},{headerName:"Reference",field:"ref",sortable:!1,flex:1,minWidth:100},{minWidth:300,field:"tags",headerName:"Tags",sortable:!1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(el.f,{row:t,refetchQueries:Y,entity:"Job"})}},{headerName:"Service",field:"{'Service': {'name': 'ORDER'}}",sortable:!0,flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return t.service}},{headerName:"Priority",field:"{'SLA': {'name': 'ORDER'}}",flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return t.priority}},{headerName:"Customer",field:"{'Customer': {'name': 'ORDER'}}",minWidth:200,flex:1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(es.f,{color:"secondary",href:`/dashboard/customers/view?id=${t.customer?.id}`,noWrap:!t.customer,children:t.customer?.name||"-"})}},{headerName:"Location",field:"{'Location': {'name': 'ORDER'}}",minWidth:300,flex:1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(es.f,{color:"secondary",href:`/dashboard/properties/view?id=${t.location?.id}`,noWrap:!t.location||l(["supplier","tenant"]),children:t.location?.name||"-"})}},{minWidth:180,flex:1,field:"{'Location': {'Manager': {'fullName': 'ORDER'}}}",headerName:"Location Manager",renderCell:e=>{let{row:t}=e;return(0,r.jsx)(es.f,{noWrap:!t.location?.manager?.id,color:"secondary",href:`/dashboard/users/view?id=${t.location?.manager?.id}`,children:t.location?.manager?.fullName})}},{headerName:"Customer (NET)",field:"customerTotal",minWidth:150,sortable:!0,flex:1,renderCell:e=>{let{row:t}=e;return`\xa3${(+(t.customerNet??0)).toFixed(2)}`}},{headerName:"Amount Outstanding",field:"amountOutstanding",sortable:!0,minWidth:150,flex:1,valueFormatter:e=>`\xa3${(+(e??0)).toFixed(2)}`},{headerName:"Supplier (NET)",field:"supplierTotal",minWidth:150,sortable:!0,flex:1,renderCell:e=>{let{row:t}=e;return`\xa3${(+(t.supplierNet??0)).toFixed(2)}`}},{headerName:l("admin")?"Net Revenue":"Revenue",field:"revenue",minWidth:150,sortable:!0,flex:1,valueFormatter:e=>`\xa3${(+(e??0)).toFixed(2)}`},{headerName:"Scheduled",field:"scheduledAt",minWidth:130,flex:1},{headerName:"Created",field:"createdAt",flex:1,minWidth:100},{headerName:"Supplier",field:"{'Supplier': {'name': 'ORDER'}}",flex:1,minWidth:140,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(es.f,{color:"secondary",noWrap:!l("admin")||!t.supplier,href:`/dashboard/suppliers/view?id=${t.supplier?.id}`,children:t.supplier?.name||""})}},{headerName:"Status",field:"status",flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(ed.f,{value:t.status})}},{headerName:"Actions",field:"actions",sortable:!1,minWidth:130,flex:1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(I.f,{actions:ev(t)})}}],[ev,l,f,h]),ew=(0,W.useMemo)(()=>eu.map(e=>{let t=e.scheduledAt?(0,j.default)(e.scheduledAt).format("YYYY-MM-DD"):e.timingStart?(0,j.default)(e.timingStart).format("YYYY-MM-DD"):"-";return{id:e.id,jobId:`J ${e.number} `,type:e.type,number:e.number,invoiceNumber:e.invoiceNumber||"-",amountOutstanding:e.amountOutstanding??e.amountOutstandingSupplier??0,ref:e.reference||"-",description:e.description||"-",service:e.service?.name||"-",priority:e.sla?.name||"-",location:e?.location,customerNet:e?.customerTotal,supplierNet:e?.supplierTotal,supplier:e?.supplier,tags:e.tags,onSiteTimingEnd:e.onSiteTimingEnd,jobReportTimingEnd:e.jobReportTimingEnd,quoteReturnedTimingEnd:e.quoteReturnedTimingEnd,revenue:e.revenue||0,scheduledAt:t,customer:e?.customer,createdAt:(0,j.default)(e.createdAt).format("YYYY-MM-DD"),status:e.status}}),[eu]),eS=(0,W.useCallback)(e=>{e.stopPropagation();let r=(0,et.W)({...w,customerId:t.customerId,locationId:t.locationId});E.default.push(`/dashboard/issues/manage${r}`)},[w,t]),e_=(0,W.useMemo)(()=>({ref:l([...K.O]),"{'Service': {'name': 'ORDER'}}":l(["admin","customer"]),customerTotal:k,supplierTotal:R,revenue:q,"{'Supplier': {'name': 'ORDER'}}":l("admin"),tags:l("admin"),"{'Customer': {'name': 'ORDER'}}":p.includes("suppliers")&&l("admin"),"{'Location': {'Manager': {'fullName': 'ORDER'}}}":l(["admin","customer"]),...o,...Object.fromEntries((e=>{switch(e){case J.d.ADMIN:return[];case J.d.SUPPLIER:return["customerTotal","revenue"];default:return["supplierTotal","revenue"]}})(s.accountType).map(e=>[e,!1]))}),[o,l,p,k,q,R,s.accountType]),eT=(0,W.useMemo)(()=>F.isEqual(w,t)?{title:"No work orders",subtitleFirstLine:"You currently have no work orders set up in the system",subtitleSecondLine:"Click create work orders to get started building.",buttonText:"Create work orders",onAction:eS}:{title:"No results",subtitleFirstLine:"The filters you have applied have returned no results",subtitleSecondLine:"Please amend and try again if necessary."},[w,eS,t]);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(eC,{open:b,close:()=>v(!1),initialFilters:t,filterType:t.filterType,setFilters:C,filtersVisibilityModel:i}),(0,r.jsxs)(c.f,{spacing:2,sx:ek,children:[(0,r.jsxs)(c.f,{width:"100%",direction:"row",justifyContent:"space-between",children:[(0,r.jsx)(A.f,{variant:"contained",startIcon:(0,r.jsx)(V.default,{}),onClick:()=>v(!0),children:"Filters"}),(0,r.jsxs)(c.f,{direction:"row",spacing:2,children:[!l(["supplier","tenant"])&&(0,r.jsx)(A.f,{variant:"contained",color:"secondary",onClick:eS,children:"Create Work Order"}),!S&&(0,r.jsx)(A.f,{startIcon:!ep&&(0,r.jsx)("img",{src:"/static/icons/csv.svg"}),disabled:ep,variant:"contained",color:"success",onClick:e=>{e.stopPropagation(),eg()},children:ep?(0,r.jsx)(O.f,{size:20,color:"secondary"}):"Export"})]})]}),(0,r.jsxs)(M.f,{sx:eR,children:[(0,r.jsx)(u.f,{ml:2,variant:"h5",sx:eq,children:"Work Orders"}),(ew?.length||ef)&&(0,r.jsx)(y.s,{...H,loading:ef,columns:eI,rows:ew,totalCount:em?.aggregate?.totalCount,columnVisibilityModel:e_,autoHeight:!1,onRowClick:e=>eb(e.row),containerHeight:"calc(100% - 52px)"}),!ew?.length&&!ef&&(0,r.jsx)(Z.f,{imageSrc:"/static/icons/no_locations_found.svg",...eT})]})]})]})}],642546)},171764,(e,t,r)=>{t.exports=function(e,t,r,n){for(var a=-1,i=null==e?0:e.length;++a<i;){var o=e[a];t(n,o,r(o),e)}return n}},299177,(e,t,r)=>{var n=e.r(885049);t.exports=function(e,t,r,a){return n(e,function(e,n,i){t(a,e,r(e),i)}),a}},316666,(e,t,r)=>{var n=e.r(171764),a=e.r(299177),i=e.r(305792),o=e.r(448684);t.exports=function(e,t){return function(r,s){var l=o(r)?n:a,d=t?t():{};return l(r,e,i(s,2),d)}}},320037,(e,t,r)=>{var n=e.r(398629),a=e.r(316666),i=Object.prototype.hasOwnProperty;t.exports=a(function(e,t,r){i.call(e,r)?e[r].push(t):n(e,r,[t])})}]);