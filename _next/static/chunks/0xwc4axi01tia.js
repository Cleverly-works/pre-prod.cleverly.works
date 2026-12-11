(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,567910,(e,t,r)=>{let i="/dashboard/formBuilder";(window.__NEXT_P=window.__NEXT_P||[]).push([i,()=>e.r(645085)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([i])})},544005,e=>{"use strict";e.s(["f",0,(e,t)=>{let r={...e};return Object.entries(t).forEach(e=>{let[t,i]=e;void 0===r[t]&&(r[t]=i)}),r}])},298314,866470,e=>{"use strict";var t=e.i(391398),r=e.i(191788),i=e.i(246896),n=e.i(680596),a=e.i(751107),o=e.i(821627),s=e.i(356119),l=e.i(886779),d=e.i(917563);e.s(["f",0,e=>{let{open:u,onClose:c,onConfirm:f,status:m=!1}=e,[p,h]=(0,r.useState)(!1),b=(0,r.useRef)(!1),g=async()=>{if(!b.current){b.current=!0,h(!0);try{await f()}finally{b.current=!1,h(!1)}}};return(0,t.jsx)(i.f,{open:u,onClose:()=>!b.current&&c(),PaperProps:{sx:{borderRadius:"8px",overflow:"hidden",width:"421px",maxWidth:"421px",minHeight:"239px",display:"flex",alignItems:"center",justifyContent:"center",margin:0,position:"relative"}},slotProps:{backdrop:{sx:{backgroundColor:"rgba(0, 0, 0, 0.8)"}}},children:(0,t.jsxs)(d.f,{sx:{position:"relative",width:"100%",height:"100%",display:"flex",flexDirection:"column"},children:[(0,t.jsx)(d.f,{sx:{position:"absolute",top:0,left:0,right:0,backgroundColor:"#2673CA",color:"#ffffff",textAlign:"center",fontSize:"12px",display:"flex",justifyContent:"center",alignItems:"center",height:"64px"},children:(0,t.jsx)(s.f,{align:"center",sx:{fontSize:"15px",justifyContent:"center"},children:m?"Move this form to Draft?":"Are you sure you want to publish this form?"})}),(0,t.jsx)(a.f,{sx:{display:"flex",justifyContent:"center",padding:0,paddingTop:"74px",flexGrow:1},children:(0,t.jsx)(s.f,{align:"center",alignContent:"center",sx:{fontSize:"14px",maxWidth:"320px",lineHeight:1.57},children:m?(0,t.jsx)("div",{children:"It can no longer be chosen for new work orders, tasks or workflows, and it is taken off the job descriptions that add it automatically. It is also removed, with anything already filled in, from work orders not started yet (raised, offered or accepted), tasks that are new or to do, and active workflows. Scheduled PPM items, work in progress and finished work keep the form and its answers."}):(0,t.jsx)("div",{children:"This will make it available for selection by users for tasks and work orders."})})}),(0,t.jsx)(n.f,{sx:{display:"flex",justifyContent:"center",padding:0,marginTop:"10px",paddingBottom:"10px"},children:(0,t.jsxs)(l.f,{direction:"row",justifyContent:"center",sx:{display:"flex",gap:"46px"},children:[(0,t.jsx)(o.f,{onClick:c,disabled:p,variant:"contained",size:"small",sx:{height:"36px",minHeight:"36px",minWidth:"100px",paddingInline:"24px",color:"#919191",backgroundColor:"transparent",justifyContent:"center",alignItems:"center",boxShadow:"none",border:"1px solid #9C9C9C",borderRadius:"4px",marginLeft:"0 !important","&:hover":{color:"#919191",backgroundColor:"transparent"}},children:"Cancel"}),(0,t.jsx)(o.f,{onClick:g,disabled:p,variant:"contained",size:"small",sx:{height:"36px",minHeight:"36px",minWidth:"100px",paddingInline:"24px",color:"#F5F5F5",backgroundColor:"#1565C0",justifyContent:"center",alignItems:"center",boxShadow:"none",borderRadius:"4px","&:hover":{color:"#F5F5F5",backgroundColor:"#1565C0"}},children:m?"Move to Draft":"Publish form"})]})})]})})}],298314);var u=e.i(511667),c=e.i(21557);let f=(e,t)=>e?`${e} ${t}${1===e?"":"s"}`:"";e.s(["f",0,()=>{let e=(0,c.f)(),[t]=(0,u.f)("/form/:formId/status",{queryKey:"form-status",method:"PUT",throwOnError:!0});return{changeFormStatus:(0,r.useCallback)(async(r,i,n)=>{let a;try{a=await t({pathParams:{formId:r},body:{status:i}})}catch{let t=i?"could not be published":"could not be moved to Draft";return e.show(n?.fieldsSaved?{content:`Your changes were saved, but the form ${t}. Please try again.`,severity:"warning"}:{content:`The form ${t}. Please try again.`,severity:"error"}),!1}return!!a&&(e.show({content:a.status?"Form published":(e=>{let{workOrders:t,tasks:r,workflows:i}=e,n=[f(t,"work order"),f(r,"task"),f(i,"workflow")].filter(Boolean),a=n.pop();if(!a)return"Form moved to Draft";let o=n.length?`${n.join(", ")} and ${a}`:a;return`Form moved to Draft. Removed from ${o}.`})(a),severity:"success"}),!0)},[t,e])}}],866470)},441625,e=>{"use strict";var t=e.i(159080);let r=t.f`
  query GetForms(
    $q: String
    $name: String
    $userId: Int
    $status: Boolean
    $createdAt: timestamptz
    $orderBy: [Form_order_by!]
    $limit: Int
    $offset: Int
  ) {
    Form(
      where: {
        _and: [
          { name: { _ilike: $q } }
          { userId: { _eq: $userId } }
          { status: { _eq: $status } }
          { createdAt: { _eq: $createdAt } }
        ]
      }
      order_by: $orderBy
      limit: $limit
      offset: $offset
    ) {
      id
      name
      description
      createdAt
      userId
      status
      formFields
      settings
      FormUser {
        id
        nameFirst
        nameLast
        __typename
      }
      __typename
    }
    meta: Form_aggregate(
      where: {
        _and: [
          { name: { _ilike: $q } }
          { userId: { _eq: $userId } }
          { status: { _eq: $status } }
          { createdAt: { _eq: $createdAt } }
        ]
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,i=t.f`
  query GetFormNames($q: String, $limit: Int = 50, $offset: Int = 0) {
    Form(where: { name: { _ilike: $q } }, limit: $limit, offset: $offset) {
      name
      id
      formFields
      settings
    }
  }
`,n=t.f`
  query GetActiveForms($q: String, $limit: Int = 50, $offset: Int = 0) {
    Form(
      where: { status: { _eq: true }, name: { _ilike: $q } }
      limit: $limit
      offset: $offset
      order_by: { name: asc }
    ) {
      name
      id
      status
      formFields
      settings
    }
  }
`,a=t.f`
  query GetFormById($id: Int!) {
    Form_by_pk(id: $id) {
      id
      userId
      status
      name
      description
      formFields
      adminId
      createdAt
      updatedAt
      settings
      meta
    }
  }
`,o=t.f`
  mutation AddForm($object1: Form_insert_input!) {
    insert_Form_one(object: $object1) {
      id
    }
  }
`,s=t.f`
  mutation UpdateForm(
    $formId: Int!
    $formSubmissionId: Int
    $formFields: jsonb
    $formChanges: Form_set_input!
    $submissionChanges: FormSubmissions_set_input
    $updateSubmissions: Boolean! = false
  ) {
    update_Form_by_pk(pk_columns: { id: $formId }, _set: $formChanges) {
      id
      userId
      status
      name
      description
      formFields
      settings
      meta
      updatedAt
    }
    update_FormSubmissions(
      where: { formId: { _eq: $formId }, entity: { _eq: "Taxonomy" } }
      _set: { submissionData: null, formFields: $formFields }
    ) {
      affected_rows
      returning {
        id
        formId
        formFields
        submissionData
        entity
        entityId
      }
    }
    update_FormSubmissions_by_pk(pk_columns: { id: $formSubmissionId }, _set: $submissionChanges)
      @include(if: $updateSubmissions) {
      id
      formId
      formFields
      submissionData
      entity
      entityId
    }
  }
`,l=t.f`
  mutation UpdateIncompleteSubmissionsByForm(
    $formId: Int!
    $formFields: jsonb!
    $submissionData: jsonb = null
  ) {
    update_FormSubmissions(
      where: {
        formId: { _eq: $formId }
        entity: { _neq: "Taxonomy" }
        _or: [
          {
            entity: { _eq: "Job" }
            FormSubmissionsJobs: { status: { _in: ["raised", "offered", "accepted"] } }
          }
          {
            entity: { _eq: "Ppm" }
            FormSubmissionsJobs: { status: { _in: ["raised", "offered", "accepted"] } }
          }
          { entity: { _eq: "Task" }, FormSubmissionsTasks: { status: { _in: ["new", "todo"] } } }
          { entity: { _eq: "Workflow" }, FormSubmissionsWorkflows: { status: { _in: ["active"] } } }
        ]
      }
      _set: { submissionData: $submissionData, formFields: $formFields }
    ) {
      affected_rows
      returning {
        id
        formId
        formFields
        submissionData
        entity
        entityId
      }
    }
  }
`,d=t.f`
  query GetFormSubmission($entity: form_submission_entity!, $entityId: Int!) {
    FormSubmissions(
      where: { _and: [{ entity: { _eq: $entity } }, { entityId: { _eq: $entityId } }] }
    ) {
      id
      formId
      userId
      formFields
      submissionData
      entity
      entityId
      type
      createdAt
      updatedAt
      form: FormSubmissionsForm {
        name
        description
        status
        settings
        createdAt
        updatedAt
      }
    }
  }
`,u=t.f`
  query GetFormSubmissionById($id: Int!) {
    FormSubmissions_by_pk(id: $id) {
      id
      formId
      userId
      formFields
      submissionData
      entity
      entityId
      type
      createdAt
      updatedAt
      form: FormSubmissionsForm {
        name
        status
        description
        settings
        createdAt
        updatedAt
      }
    }
  }
`,c=t.f`
  mutation CreateFormSubmissions(
    $formId: Int!
    $userId: Int!
    $formFields: jsonb!
    $submissionData: jsonb
    $entity: form_submission_entity!
    $entityId: Int!
  ) {
    insert_FormSubmissions_one(
      object: {
        formId: $formId
        userId: $userId
        formFields: $formFields
        submissionData: $submissionData
        entity: $entity
        entityId: $entityId
      }
    ) {
      id
      formId
      userId
      formFields
      submissionData
      entity
      entityId
    }
  }
`;t.f`
  mutation CreateFormSubmissionsBulk($objects: [FormSubmissions_insert_input!]!) {
    insert_FormSubmissions(objects: $objects) {
      affected_rows
    }
  }
`;let f=t.f`
  mutation UpdateFormSubmission($id: Int!, $changes: FormSubmissions_set_input!) {
    update_FormSubmissions_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
      formId
      formFields
      submissionData
      entity
      entityId
      type
      pdfGenerationStatus
      pdfGenerationId
    }
  }
`,m=t.f`
  mutation deleteFormSubmission($id: Int!) {
    delete_FormSubmissions(where: { id: { _eq: $id } }) {
      affected_rows
    }
  }
`;t.f`
  query GetFormSubmissionMedia($id: Int!, $entity: form_submission_entity!) {
    Media(
      where: {
        Media_Entities: {
          entity: { _eq: "FormSubmission" }
          FormSubmissions: { entityId: { _eq: $id }, entity: { _eq: $entity } }
        }
      }
    ) {
      id
      filename
      extension
      caption
      type
      category
      meta
      visibility
    }
  }
`,e.s(["H",0,o,"O",0,c,"F",0,m,"W",0,n,"a",0,r,"z",0,a,"B",0,i,"G",0,d,"_",0,u,"k",0,s,"p",0,f,"I",0,l])},128662,e=>{"use strict";var t=e.i(391398),r=e.i(691567),i=e.i(280445),n=e.i(115871),a=e.i(813843),o=e.i(755548),s=e.i(587369);let l=(0,i.f)("img")({width:"300px",height:"250px"}),d={},u={},c={},f={},m={},p=e=>{let{imageSrc:r,sx:i=d,imageSx:p=u,title:h="",titleSx:b=c,subtitleFirstLine:g="",subtitleFirstLineSx:x=f,subtitleSecondLine:y="",subtitleSecondLineSx:v=m,buttonText:j,onAction:_=null}=e,I=(0,s.f)("(max-width: 400px)");return(0,t.jsxs)(a.f,{sx:{...i,width:"100%",height:"100%"},justifyContent:"center",alignItems:"center",spacing:2,color:"#757575",children:[(0,t.jsx)(l,{src:r,sx:{...p,width:I?"250px":"300px"}}),(0,t.jsx)(n.f,{typography:"h5",sx:{...b},children:h}),(0,t.jsxs)(a.f,{alignItems:"center",sx:{padding:"0px 10px",textAlign:"center"},children:[(0,t.jsx)(n.f,{sx:{...x},children:g}),(0,t.jsx)(n.f,{sx:{...v},children:y})]}),j&&_&&(0,t.jsx)(o.f,{variant:"contained",color:"secondary",onClick:_,children:j})]})};p.propTypes={imageSrc:r.string,title:r.string,subtitleFirstLine:r.string,subtitleSecondLine:r.string,onAction:r.func,sx:r.object,imageSx:r.object,titleSx:r.object,subtitleFirstLineSx:r.object,subtitleSecondLineSx:r.object},e.s(["f",0,p])},890854,e=>{"use strict";var t=e.i(391398),r=e.i(191788),i=e.i(203828),n=e.i(691567),a=e.i(920235),o=e.i(738251),s=e.i(813843),l=e.i(115871),d=e.i(529292),u=e.i(280445),c=e.i(449587),f=e.i(317536),m=e.i(974261),p=e.i(332789),h=e.i(340569),b=e.i(749231),g=e.i(845825),x=e.i(587369);let y=()=>{},v=e=>{let{currentPage:r=1,totalCount:i=0,pageSize:n=50,onPageChange:a=y}=e,o=(0,x.f)("(max-width:400px)"),s=(0,x.f)("(max-width:500px)");return(0,t.jsx)(j,{mb:2,page:r,count:Math.ceil(i/n),onChange:(e,t)=>a(t),variant:"outlined",shape:"rounded",size:o?"small":"medium",hidePrevButton:1===r,hideNextButton:r===Math.ceil(i/n),siblingCount:+!s,renderItem:e=>(0,t.jsx)(g.f,{slots:{previous:()=>"Previous",next:()=>"Next"},...e})})};v.propTypes={currentPage:n.default.number,totalCount:n.default.number,pageSize:n.default.number,onPageChange:n.default.func};let j=(0,u.f)(b.f)(e=>{let{hidePrevButton:t,hideNextButton:r,theme:i}=e;return{"&.MuiPagination-root":{alignSelf:"center",marginTop:"16px"},"& .MuiPaginationItem-root":{fontWeight:600,margin:0,borderRadius:0},"& .MuiPagination-ul > li:last-child .MuiPaginationItem-previousNext:last-child":{margin:0,borderRadius:"0 5px 5px 0"},"& .MuiPagination-ul > li:first-child .MuiPaginationItem-previousNext:last-child":{margin:0,borderRadius:"5px 0 0 5px"},"& button.Mui-selected":{color:i.palette.white.main,backgroundColor:i.palette.secondary.main,...r?{borderRadius:"0 5px 5px 0"}:{},...t?{borderRadius:"5px 0 0 5px"}:{}}}});var _=e.i(544005),I=e.i(98762);let w={columns:[],history:!1,loading:!1,rows:[],noResultsMessage:"There are no results.",autoHeight:!0},F=(0,r.forwardRef)((e,n)=>{let a=(0,_.f)(e,w),{columns:o,history:d,initialSort:u,meta:b,refetch:g,paginationSize:x,containerHeight:y,containerMaxHeight:j,noResultsMessage:F,autoHeight:S,stateKey:k,onColumnOrderChange:M,onColumnWidthChange:D,slotProps:A}=a,q=(0,i.useRouter)(),{query:P={}}=q,{apiRef:T,displayColumns:O,persistColumnOrder:B,persistColumnWidth:G}=(0,p.f)({stateKey:k,columns:o});(0,h.f)(T,!a.disableColumnReorder);let U=(0,r.useMemo)(()=>({...A,baseTooltip:{disableTouchListener:!0,...A?.baseTooltip}}),[A]),z=(0,r.useCallback)((e,t,r)=>{M?.(e,t,r),B()},[M,B]),H=(0,r.useCallback)((e,t,r)=>{D?.(e,t,r),G(e)},[D,G]),[N,Y]=(0,r.useState)(parseInt(P?.page,10)||1),[R,L]=(0,r.useState)(x||m.r.paginationSize),W=u;W||(W={item:"createdAt",order:"desc"});let[E,V]=(0,r.useState)({item:W.item,order:W.order}),J=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,{query:t={}}=q;if(e>1?t.page=e:delete t.page,!(Object.keys(t).length>0))return{};{let r=Object.keys(t).map(r=>"page"===r?`${r}=${e}`:`${r}=${t[r]}`).join("&");return`?${r}`}};return(0,r.useImperativeHandle)(n,()=>({currentPage:N,pageSize:R,sort:E,resetPagination(){let e;V({item:W.item,order:W.order}),Y(1),e=J(),q.push(e),L(x||m.r.paginationSize)}})),(0,t.jsxs)(C,{containerHeight:y,containerMaxHeight:j,children:[(0,t.jsx)($,{hideFooter:!0,disableColumnMenu:!0,disableSelectionOnClick:!0,autoHeight:S,sortingMode:"server",onSortModelChange:e=>(e=>{let t={item:W.item,order:W.order};if(e&&e.field&&e.sort){let r=o.find(t=>{let{field:r}=t;return r===e.field});t={item:r?.sortName||e.field||e.item||W.item,order:e.sort||e.order||W.order}}V(t),g&&g({orderBy:(0,I.v)(t,W.inneritem)})})(e[0]),pageSize:R,slots:{columnSortedAscendingIcon:()=>(0,t.jsx)(c.default,{}),columnSortedDescendingIcon:()=>(0,t.jsx)(f.default,{}),columnUnsortedIcon:()=>(0,t.jsxs)(s.f,{alignItems:"center",sx:{width:"33px"},children:[(0,t.jsx)(c.default,{sx:{marginBottom:"-15px"}}),(0,t.jsx)(f.default,{})]}),noResultsOverlay:()=>(0,t.jsx)(s.f,{height:"100%",alignItems:"center",justifyContent:"center",spacing:1,p:1,children:(0,t.jsx)(l.f,{children:F})}),noRowsOverlay:()=>(0,t.jsx)(s.f,{height:"100%",alignItems:"center",justifyContent:"center",spacing:1,p:1,children:(0,t.jsx)(l.f,{children:F})})},...a,apiRef:T,slotProps:U,columns:O,onColumnOrderChange:z,onColumnWidthChange:H}),b&&Math.ceil(b.aggregate.totalCount/R)>1&&(0,t.jsx)(v,{currentPage:N,totalCount:b.aggregate.totalCount,pageSize:R,onPageChange:e=>{let t=J(e);d&&q.push(t),Y(e),!d&&g&&g({offset:(e-1)*R})}})]})});F.propTypes={history:n.default.bool,initialSort:n.default.object,loading:n.default.bool,meta:n.default.object,refetch:n.default.func,paginationSize:n.default.number,noResultsMessage:n.default.string,columns:n.default.array,rows:n.default.array,autoHeight:n.default.bool};let C=(0,u.f)(o.f)(e=>{let{containerHeight:t,containerMaxHeight:r}=e;return{height:t,maxHeight:r,display:"flex",flexDirection:"column"}}),$=(0,u.f)(a.f)(e=>{let{theme:t,hideHeader:r,rows:i,loading:n,rowHeight:a,isPdf:o}=e;return{"--DataGrid-overlayHeight":"40px","&.MuiDataGrid-root":{color:t.palette.black.main,border:"none",...o&&{"@media print":{display:"block"}}},"& .MuiDataGrid-main":{...o&&{"@media print":{overflow:"visible !important"}}},"& .MuiDataGrid-columnHeaders":{...r&&{display:"none"},"& .MuiDataGrid-iconButtonContainer":{visibility:"visible","& .MuiButtonBase-root.MuiIconButton-root":{backgroundColor:"inherit",color:t.palette.black.main,"&:hover":{backgroundColor:"rgba(0, 0, 0, 0.1)"}}}},"& .MuiDataGrid-columnHeader":{touchAction:"pan-y"},"& .MuiDataGrid-virtualScroller":{overscrollBehaviorX:"contain",...r&&{marginTop:"0 !important"},...o&&{"@media print":{overflow:"visible !important"}}},"& .MuiDataGrid-iconSeparator":{opacity:0},"& .MuiDataGrid-columnHeaderTitle":{fontWeight:700},"& .MuiButtonBase-root.MuiDataGrid-columnHeaderTitle":{fontWeight:700},"& .MuiDataGrid-virtualScrollerContent":{...o&&{height:"initial !important",minHeight:"initial !important"}},"& .MuiDataGrid-virtualScrollerRenderZone":{...o&&{position:"relative"}},"& .MuiDataGrid-overlayWrapper":{"& .MuiCircularProgress-root":{color:t.palette.secondary.main}},"& .MuiDataGrid-row":{...o&&{minHeight:`${a}cm !important`,maxHeight:`${a}cm !important`}},"& .MuiDataGrid-row > .MuiDataGrid-cell":{...o&&{minHeight:`${a}cm !important`,maxHeight:`${a}cm !important`}},"& .MuiDataGrid-columnHeaderCheckbox":{"& .MuiButtonBase-root.MuiCheckbox-root > .MuiSvgIcon-root":{color:t.palette.secondary.main,'&[data-testid="CheckBoxOutlineBlankIcon"]':{color:"currentColor"}}},"& .MuiDataGrid-row > .MuiDataGrid-cellCheckbox":{"& .MuiButtonBase-root.MuiCheckbox-root > .MuiSvgIcon-root":{color:t.palette.secondary.main,'&[data-testid="CheckBoxOutlineBlankIcon"]':{color:"currentColor"}}},"& .MuiDataGrid-row.even":{backgroundColor:t.palette.muiLightGray.main,"&:hover, &.Mui-hovered":{backgroundColor:(0,d._)(t.palette.muiLightGray.main,.3),"@media (hover: none)":{backgroundColor:"transparent"}},"&.Mui-selected":{backgroundColor:(0,d._)(t.palette.muiLightGray.main,.3+t.palette.action.selectedOpacity),"&:hover, &.Mui-hovered":{backgroundColor:(0,d._)(t.palette.muiLightGray.main,.3+t.palette.action.selectedOpacity+t.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:(0,d._)(t.palette.muiLightGray.main,.3+t.palette.action.selectedOpacity)}}}}}});e.s(["f",0,F],890854)},98762,e=>{"use strict";var t=e.i(191788),r=e.i(949125),i=e.i(974261),n=e.i(491230);let a=(e,t)=>{let{item:r,order:i}=e;return(0,n.f)(r.replace(/ORDER/i,i))||{[r]:t?{[t]:i}:i}};e.s(["v",0,a,"Y",0,e=>{let{filters:n,newFilters:o,initialSort:s}=e,l=(0,t.useRef)(void 0),[d,u]=(0,t.useState)({}),[c,f]=(0,t.useState)({}),m=s||{item:"createdAt",order:"desc"},p=a({item:l.current?.sort.item||m.item,order:l.current?.sort.order||m.order},m.inneritem);return(0,t.useEffect)(()=>{let e=!(0,r.default)(d,n),t=!(0,r.default)(c,o);if(e&&(u(n),l?.current?.resetPagination()),t&&(f(o),l?.current?.resetPagination()),l?.current?.setSort&&!(e||t)){let e=l.current?.sort?.item&&l.current?.sort?.order?{item:l.current?.sort?.item,order:l.current?.sort?.order}:p;l.current.setSort(e)}},[n,o]),{initialData:{...n,newFilters:o?.length>0?o:void 0,limit:l.current?.pageSize==="Infinity"?null:parseInt(l.current?.pageSize,10)||i.r.paginationSize,offset:(l.current?.currentPage-1||0)*(l.current?.pageSize||i.r.paginationSize),orderBy:p},initialSort:s,ref:l}}])},637129,e=>{"use strict";var t=e.i(191788),r=e.i(159080),i=e.i(776204),n=e.i(432171),a=e.i(498681);let o=r.f`
  query GetAccountUserFilters($accountUserId: Int!) {
    accountUser: Account_User_by_pk(id: $accountUserId) {
      filters
    }
  }
`,s=r.f`
  mutation SetAccountUserFilters($accountUserId: Int!, $filters: jsonb) {
    update_Account_User_by_pk(pk_columns: { id: $accountUserId }, _append: { filters: $filters }) {
      id
    }
  }
`;e.s(["f",0,function(e,r){let l=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"sessionStorage",{user:d}=(0,a.f)(),[u,c]=(0,t.useState)(()=>{try{switch(l){case"network":case"state":return r;case"sessionStorage":return JSON.parse(window.sessionStorage.getItem(e))||r}}catch(e){return r}});(0,n.t)(o,{variables:{accountUserId:d?.accountUserId},skip:"network"!==l,onCompleted:t=>{let{accountUser:i}=t;i&&c(i.filters[e]||r)}});let[f]=(0,i.f)(s);return[u,t=>{try{let r=t instanceof Function?t(u):t;switch(c(r),l){case"network":f({variables:{accountUserId:d?.accountUserId,filters:{[e]:r}}});break;case"sessionStorage":window.sessionStorage.setItem(e,JSON.stringify(r))}}catch(e){}}]}])},936333,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var n=i(e.r(421506)),a=e.r(391398);r.default=(0,n.default)((0,a.jsx)("path",{d:"M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z"}),"ContentCopy")},952137,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var n=i(e.r(421506)),a=e.r(391398);r.default=(0,n.default)((0,a.jsx)("path",{d:"M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z"}),"ModeEdit")},891723,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var n=i(e.r(421506)),a=e.r(391398);r.default=(0,n.default)((0,a.jsx)("path",{d:"M2 20h20v-4H2zm2-3h2v2H4zM2 4v4h20V4zm4 3H4V5h2zm-4 7h20v-4H2zm2-3h2v2H4z"}),"Storage")},917563,e=>{"use strict";var t=e.i(738251);e.s(["f",()=>t.f])},16135,e=>{"use strict";var t=e.i(800884);e.s(["f",()=>t.f])},246896,680596,751107,e=>{"use strict";var t=e.i(382161);e.s(["f",()=>t.f],246896);var r=e.i(77052);e.s(["f",()=>r.f],680596);var i=e.i(185758);e.s(["f",()=>i.f],751107)},121432,e=>{"use strict";var t=e.i(773831);e.s(["f",()=>t.f])},605224,e=>{"use strict";var t=e.i(683125);e.s(["f",()=>t.f])},706692,e=>{"use strict";var t=e.i(587369);e.s(["f",()=>t.f])},625106,(e,t,r)=>{t.exports=e.r(689346)(e.r(247663),"DataView")},441298,(e,t,r)=>{t.exports=e.r(689346)(e.r(247663),"Promise")},340682,(e,t,r)=>{t.exports=e.r(689346)(e.r(247663),"Set")},650119,(e,t,r)=>{var i=e.r(933571),n=e.r(729549),a=e.r(630357);function o(e){var t=-1,r=null==e?0:e.length;for(this.__data__=new i;++t<r;)this.add(e[t])}o.prototype.add=o.prototype.push=n,o.prototype.has=a,t.exports=o},278166,(e,t,r)=>{t.exports=e.r(689346)(e.r(247663),"WeakMap")},856408,(e,t,r)=>{t.exports=function(e,t){for(var r=-1,i=null==e?0:e.length,n=0,a=[];++r<i;){var o=e[r];t(o,r,e)&&(a[n++]=o)}return a}},576723,(e,t,r)=>{t.exports=function(e,t){for(var r=-1,i=t.length,n=e.length;++r<i;)e[n+r]=t[r];return e}},297560,(e,t,r)=>{t.exports=function(e,t){for(var r=-1,i=null==e?0:e.length;++r<i;)if(t(e[r],r,e))return!0;return!1}},538916,(e,t,r)=>{var i=e.r(576723),n=e.r(448684);t.exports=function(e,t,r){var a=t(e);return n(e)?a:i(a,r(e))}},190835,(e,t,r)=>{var i=e.r(858056),n=e.r(432836);t.exports=function e(t,r,a,o,s){return t===r||(null!=t&&null!=r&&(n(t)||n(r))?i(t,r,a,o,e,s):t!=t&&r!=r)}},858056,(e,t,r)=>{var i=e.r(698620),n=e.r(536712),a=e.r(317744),o=e.r(804191),s=e.r(268829),l=e.r(448684),d=e.r(613272),u=e.r(75299),c="[object Arguments]",f="[object Array]",m="[object Object]",p=Object.prototype.hasOwnProperty;t.exports=function(e,t,r,h,b,g){var x=l(e),y=l(t),v=x?f:s(e),j=y?f:s(t);v=v==c?m:v,j=j==c?m:j;var _=v==m,I=j==m,w=v==j;if(w&&d(e)){if(!d(t))return!1;x=!0,_=!1}if(w&&!_)return g||(g=new i),x||u(e)?n(e,t,r,h,b,g):a(e,t,v,r,h,b,g);if(!(1&r)){var F=_&&p.call(e,"__wrapped__"),C=I&&p.call(t,"__wrapped__");if(F||C){var $=F?e.value():e,S=C?t.value():t;return g||(g=new i),b($,S,r,h,g)}}return!!w&&(g||(g=new i),o(e,t,r,h,b,g))}},758629,(e,t,r)=>{var i=e.r(734274),n=e.r(517059),a=Object.prototype.hasOwnProperty;t.exports=function(e){if(!i(e))return n(e);var t=[];for(var r in Object(e))a.call(e,r)&&"constructor"!=r&&t.push(r);return t}},33483,(e,t,r)=>{t.exports=function(e,t){return e.has(t)}},536712,(e,t,r)=>{var i=e.r(650119),n=e.r(297560),a=e.r(33483);t.exports=function(e,t,r,o,s,l){var d=1&r,u=e.length,c=t.length;if(u!=c&&!(d&&c>u))return!1;var f=l.get(e),m=l.get(t);if(f&&m)return f==t&&m==e;var p=-1,h=!0,b=2&r?new i:void 0;for(l.set(e,t),l.set(t,e);++p<u;){var g=e[p],x=t[p];if(o)var y=d?o(x,g,p,t,e,l):o(g,x,p,e,t,l);if(void 0!==y){if(y)continue;h=!1;break}if(b){if(!n(t,function(e,t){if(!a(b,t)&&(g===e||s(g,e,r,o,l)))return b.push(t)})){h=!1;break}}else if(!(g===x||s(g,x,r,o,l))){h=!1;break}}return l.delete(e),l.delete(t),h}},317744,(e,t,r)=>{var i=e.r(889239),n=e.r(84742),a=e.r(198373),o=e.r(536712),s=e.r(692152),l=e.r(231853),d=i?i.prototype:void 0,u=d?d.valueOf:void 0;t.exports=function(e,t,r,i,d,c,f){switch(r){case"[object DataView]":if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)break;e=e.buffer,t=t.buffer;case"[object ArrayBuffer]":if(e.byteLength!=t.byteLength||!c(new n(e),new n(t)))break;return!0;case"[object Boolean]":case"[object Date]":case"[object Number]":return a(+e,+t);case"[object Error]":return e.name==t.name&&e.message==t.message;case"[object RegExp]":case"[object String]":return e==t+"";case"[object Map]":var m=s;case"[object Set]":var p=1&i;if(m||(m=l),e.size!=t.size&&!p)break;var h=f.get(e);if(h)return h==t;i|=2,f.set(e,t);var b=o(m(e),m(t),i,d,c,f);return f.delete(e),b;case"[object Symbol]":if(u)return u.call(e)==u.call(t)}return!1}},804191,(e,t,r)=>{var i=e.r(577256),n=Object.prototype.hasOwnProperty;t.exports=function(e,t,r,a,o,s){var l=1&r,d=i(e),u=d.length;if(u!=i(t).length&&!l)return!1;for(var c=u;c--;){var f=d[c];if(!(l?f in t:n.call(t,f)))return!1}var m=s.get(e),p=s.get(t);if(m&&p)return m==t&&p==e;var h=!0;s.set(e,t),s.set(t,e);for(var b=l;++c<u;){var g=e[f=d[c]],x=t[f];if(a)var y=l?a(x,g,f,t,e,s):a(g,x,f,e,t,s);if(!(void 0===y?g===x||o(g,x,r,a,s):y)){h=!1;break}b||(b="constructor"==f)}if(h&&!b){var v=e.constructor,j=t.constructor;v!=j&&"constructor"in e&&"constructor"in t&&!("function"==typeof v&&v instanceof v&&"function"==typeof j&&j instanceof j)&&(h=!1)}return s.delete(e),s.delete(t),h}},577256,(e,t,r)=>{var i=e.r(538916),n=e.r(40811),a=e.r(622335);t.exports=function(e){return i(e,a,n)}},40811,(e,t,r)=>{var i=e.r(856408),n=e.r(1107),a=Object.prototype.propertyIsEnumerable,o=Object.getOwnPropertySymbols;t.exports=o?function(e){return null==e?[]:i(o(e=Object(e)),function(t){return a.call(e,t)})}:n},268829,(e,t,r)=>{var i=e.r(625106),n=e.r(696138),a=e.r(441298),o=e.r(340682),s=e.r(278166),l=e.r(912904),d=e.r(742186),u="[object Map]",c="[object Promise]",f="[object Set]",m="[object WeakMap]",p="[object DataView]",h=d(i),b=d(n),g=d(a),x=d(o),y=d(s),v=l;(i&&v(new i(new ArrayBuffer(1)))!=p||n&&v(new n)!=u||a&&v(a.resolve())!=c||o&&v(new o)!=f||s&&v(new s)!=m)&&(v=function(e){var t=l(e),r="[object Object]"==t?e.constructor:void 0,i=r?d(r):"";if(i)switch(i){case h:return p;case b:return u;case g:return c;case x:return f;case y:return m}return t}),t.exports=v},692152,(e,t,r)=>{t.exports=function(e){var t=-1,r=Array(e.size);return e.forEach(function(e,i){r[++t]=[i,e]}),r}},517059,(e,t,r)=>{t.exports=e.r(358705)(Object.keys,Object)},729549,(e,t,r)=>{t.exports=function(e){return this.__data__.set(e,"__lodash_hash_undefined__"),this}},630357,(e,t,r)=>{t.exports=function(e){return this.__data__.has(e)}},231853,(e,t,r)=>{t.exports=function(e){var t=-1,r=Array(e.size);return e.forEach(function(e){r[++t]=e}),r}},949125,(e,t,r)=>{var i=e.r(190835);t.exports=function(e,t){return i(e,t)}},622335,(e,t,r)=>{var i=e.r(419188),n=e.r(758629),a=e.r(379858);t.exports=function(e){return a(e)?i(e):n(e)}},1107,(e,t,r)=>{t.exports=function(){return[]}},645085,e=>{"use strict";var t=e.i(391398),r=e.i(293965),i=e.i(191788),n=e.i(362537),a=e.i(203828),o=e.i(432171),s=e.i(322135),l=e.i(441625),d=e.i(477882),u=e.i(356119),c=e.i(886779),f=e.i(821627),m=e.i(121432),p=e.i(16135),h=e.i(936333),b=e.i(952137),g=e.i(890854),x=e.i(98762),y=e.i(128662),v=e.i(691567),j=e.i(605224),_=e.i(280445),I=e.i(164056),w=e.i(917563),F=e.i(706692),C=e.i(422411),$=e.i(637129),S=e.i(106997),k=e.i(722394);let M=e=>{let{initialFilters:r,filters:a,setFilters:s,open:d,onClose:m}=e,p=(0,F.f)("(max-width: 400px)"),[h,b]=(0,i.useState)(""),[g,x]=(0,i.useState)(a.createdAt?(0,n.default)(a.createdAt,"YYYY-MM-DD"):null),[y,v]=(0,$.f)(`form_data_${r.filterType}`,r),{data:j,loading:_}=(0,o.t)(l.a,{variables:{userId:r.userId??null,status:r?.status??null,name:a.name?a.name:null,q:""!==h?`%${h}%`:null,createdAt:r.createdAt||null,limit:50,offset:0}}),M=(0,i.useMemo)(()=>j?.Form||[],[j?.Form]),P=(0,i.useMemo)(()=>{if(!j||!j.Form)return[];let e=new Map;return j.Form.forEach(t=>{let r=t.FormUser;r&&!e.has(t.userId)&&e.set(t.userId,{id:t.userId,fullName:`${r.nameFirst} ${r.nameLast}`})}),Array.from(e.values())},[j]),{control:T,handleSubmit:O,register:B,reset:G,errors:U}=(0,C.G)({defaultValues:{name:y.name?{label:y.name,value:y.name}:null,status:void 0!==y.status&&null!==y.status?{label:!0===y.status?"Published":"Draft",value:y.status}:null,userId:y.userId&&y?.FormUser?{label:`${y?.FormUser?.nameFirst} ${y?.FormUser?.nameLast}`,value:y.userId}:null,q:y.q||"",createdAt:y.createdAt?(0,n.default)(y.createdAt).format("YYYY-MM-DD"):null}}),z=(0,i.useCallback)(e=>{x((0,n.default)(e,"YYYY-MM-DD"))},[]),H=(0,i.useCallback)(()=>{s(r),G(),m(),v({...r,filterType:r.filterType})},[r,s,v,m,G]);return(0,t.jsx)(A,{open:d,onClose:m,sx:D.modal,children:(0,t.jsx)("form",{onSubmit:O(e=>{let t={...a,...e,name:e?.name?.value??null,q:e?.name?.value?null:e.q,FormUser:M.find(t=>t.userId===e?.userId?.value)?.FormUser,status:e?.status!==null&&e?.status!==void 0?e?.status?.value:null,userId:e?.userId?.value??null,createdAt:e?.createdAt??null};s({...t,q:e.q?`%${e.q}%`:null}),v({...t,filterType:r.filterType}),G(),m()}),children:(0,t.jsxs)(q,{children:[(0,t.jsx)(u.f,{variant:"h6",sx:D.title,children:"Filters"}),(0,t.jsxs)(c.f,{direction:"row",flexWrap:"wrap",justifyContent:"center",children:[(0,t.jsx)(I.f,{fullWidth:!0,variant:"standard",color:"secondary",label:"Search...",name:"q",value:h,inputRef:B,onChange:e=>b(e.target.value)}),(0,t.jsx)(w.f,{sx:D.inputContainer(p),children:(0,t.jsx)(C.e,{name:"status",control:T,render:e=>{let{value:r,onChange:i}=e;return(0,t.jsx)(S.f,{value:r,onChange:(e,t)=>i(t),limitTags:6,label:"Select status",options:[{label:"Published",value:!0},{label:"Draft",value:!1}],getOptionLabel:e=>"string"==typeof e?e:e.label||"",isOptionEqualToValue:(e,t)=>e.value===t?.value,textFieldProps:{label:"Status",variant:"standard",color:"secondary",helperText:U.status?.message}})}})}),(0,t.jsx)(w.f,{sx:D.inputContainer(p),children:(0,t.jsx)(C.e,{name:"name",control:T,render:e=>{let{value:r,onChange:i}=e;return(0,t.jsx)(S.f,{value:r,limitTags:6,onChange:(e,t)=>i(t),loading:_,getOptionLabel:e=>"string"==typeof e?e:e.label||"",options:(M||[]).map(e=>({label:e.name,value:e.name})),label:"Select name",isOptionEqualToValue:(e,t)=>e.value===t?.value,setSearch:b,textFieldProps:{color:"secondary",variant:"standard",label:"Name"}})}})}),(0,t.jsx)(w.f,{sx:D.inputContainer(p),children:(0,t.jsx)(C.e,{name:"createdAt",control:T,render:e=>{let{onChange:r}=e;return(0,t.jsx)(k.f,{sx:{"&.MuiFormControl-root.MuiTextField-root":{width:"100%"}},value:g,format:"DD/MM/YYYY",onChange:e=>{if(e){let t=(0,n.default)(e).format("YYYY-MM-DD");z(e),r(t)}else r(null),z(null)},slotProps:{textField:{fullWidth:!0,label:"Date created",variant:"standard",color:"secondary"}}})}})}),(0,t.jsx)(w.f,{sx:D.inputContainer(p),children:(0,t.jsx)(C.e,{name:"userId",control:T,render:e=>{let{value:r,onChange:i}=e;return(0,t.jsx)(S.f,{limitTags:6,color:"secondary",value:r,onChange:(e,t)=>i(t),getOptionLabel:e=>"string"==typeof e?e:e?.fullName||"",isOptionEqualToValue:(e,t)=>e.id===t?.id,options:P.map(e=>({label:e.fullName||`User ${e.id}`,value:e.id})),label:"Created by",textFieldProps:{label:"Created by",variant:"standard",color:"secondary",error:U.userId,helperText:U.userId?.message}})}})}),(0,t.jsxs)(c.f,{width:"100%",direction:"row",justifyContent:"flex-end",spacing:2,sx:D.bottomButtons,children:[(0,t.jsx)(f.f,{variant:"contained",color:"danger",onClick:()=>H(),children:"Cancel"}),(0,t.jsx)(f.f,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})]})]})})})},D={modal:{width:"100%",height:"100%"},inputContainer:e=>({width:e?"100%":"50%",...e?{padding:"10px 0px"}:{padding:"10px"}}),bottomButtons:{marginTop:"20px"},title:{fontWeight:600,marginBottom:"15px"}},A=(0,_.f)(j.f)(()=>({display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"})),q=(0,_.f)(d.f)(()=>({padding:"24px",maxWidth:"700px",maxHeight:"100vh",overflowY:"scroll"}));M.propTypes={initialFilters:v.default.object.isRequired,filters:v.default.object.isRequired,setFilters:v.default.func.isRequired,open:v.default.bool.isRequired,onClose:v.default.func.isRequired};var P=e.i(891723),T=e.i(298314),O=e.i(866470);e.i(167241);var B=e.i(256829),G=e.i(529069),U=e.i(65295);let z=["status","name","createdAt","userId","q"],H=e=>{let{initialFilters:r}=e,[v,j]=(0,i.useState)({...r}),[,_]=(0,$.f)(`form_data_${r?.filterType}`,r),[I,w]=(0,i.useState)(!1),[F,C]=(0,i.useState)(!1),[S,k]=(0,i.useState)(),{changeFormStatus:D}=(0,O.f)(),A=(0,i.useMemo)(()=>({item:"createdAt",order:"desc"}),[]),{initialData:q,ref:H}=(0,x.Y)({filters:v,initialSort:A}),{data:N,loading:Y,refetch:R}=(0,o.t)(l.a,{variables:{...q,...v,userId:v.userId??q.userId,status:v.status??q.status,name:v.name??q.name,createdAt:v.createdAt??q.createdAt,limit:50}}),L=(0,i.useCallback)(e=>{let t={...v};t[e]=null,"name"===e&&delete t.q,j(t),_({...t,filterType:r?.filterType})},[v,_,r?.filterType]),W=(0,i.useCallback)(()=>a.default.push("/dashboard/formBuilder/create"),[]),E=(0,i.useCallback)(e=>{a.default.push(`/dashboard/formBuilder/edit?id=${e.id}`)},[]),V=(0,i.useCallback)(e=>{a.default.push(`/dashboard/formBuilder/copy/${e.id}`)},[]),J=(0,i.useCallback)((e,t)=>{k(t),C(!0)},[]),X=(0,i.useCallback)(async()=>{!S||await D(S.id,!S.status)&&(R(),C(!1))},[D,R,S]),K=(0,i.useCallback)(()=>C(!1),[]),Z=(0,i.useCallback)(e=>{j(e)},[j]),Q=(0,i.useCallback)(e=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(s.f,{title:(0,t.jsx)("span",{style:{fontSize:"0.8rem"},children:"Edit"}),placement:"top",arrow:!0,enterDelay:500,children:(0,t.jsx)(m.f,{onClick:()=>E(e),children:(0,t.jsx)(b.default,{})})}),(0,t.jsx)(s.f,{title:(0,t.jsx)("span",{style:{fontSize:"0.8rem"},children:"Duplicate"}),placement:"top",arrow:!0,enterDelay:500,children:(0,t.jsx)(m.f,{onClick:()=>V(e),children:(0,t.jsx)(h.default,{})})})]}),[E,V]),ee=[{flex:1,field:"status",headerName:"",sortable:!1,minWidth:50,renderCell:e=>{let{row:r}=e;return(0,t.jsx)(G.f,{checked:!0===r.status,onChange:e=>J(e,r),color:"secondary"})}},{flex:1,field:"name",sortName:"name",headerName:"Form name",sortable:!0,minWidth:250},{flex:1,headerName:"Form description",field:"description",sortName:"description",minWidth:270,sortable:!0},{flex:1,field:"createdAt",sortName:"createdAt",headerName:"Date created",sortable:!0,minWidth:120,renderCell:e=>{let{row:t}=e;return(0,U.f)(String(t.createdAt))}},{flex:1,field:"userId",headerName:"Created by",sortName:"userId",sortable:!0,minWidth:130,renderCell:e=>{let{row:r}=e;return(0,t.jsx)(B.f,{noWrap:!r.createdBy,color:"secondary",href:`/dashboard/users/view?id=${r.userId}`,children:r.createdBy})}},{flex:1,field:"published",headerName:"Status",sortable:!0,sortName:"status",minWidth:100},{flex:1,field:"actions",headerName:"Actions",sortable:!1,minWidth:60,renderCell:e=>{let{row:t}=e;return Q(t)}}],et=(0,i.useMemo)(()=>(N?.Form||[]).map(e=>({userId:e.FormUser?.id,createdBy:e.FormUser?`${e.FormUser?.nameFirst||""} ${e.FormUser?.nameLast||""}`.trim():"Unknown User",id:e.id,name:e.name,description:e.description||"No description",status:e.status,published:e.status?"Published":"Draft",createdAt:(0,n.default)(e.createdAt).format("YYYY-MM-DD"),actions:""})),[N?.Form]),er=(0,i.useMemo)(()=>0===et.length&&(q?.q||q?.userId||q?.createdAt||q?.name||q?.status)?{title:"No results",subtitleFirstLine:"The filters you have applied have returned no results",subtitleSecondLine:"Please amend and try again if necessary."}:{title:"No templates found",subtitleFirstLine:"It looks like you haven't created any form templates yet.",subtitleSecondLine:"Start by creating your first form to get things rolling!",buttonText:"Create new form",onAction:W},[et.length,q?.q,q?.userId,q?.createdAt,q?.name,q?.status,W]);return(0,t.jsxs)(t.Fragment,{children:[I&&(0,t.jsx)(M,{initialFilters:r,open:I,filters:v,setFilters:Z,onClose:()=>w(!1)}),(0,t.jsx)(T.f,{open:F,onClose:K,onConfirm:X,status:S?.status}),(0,t.jsxs)(c.f,{width:"100%",spacing:2,sx:{height:"100%"},children:[(0,t.jsxs)(c.f,{width:"100%",direction:"row",justifyContent:"space-between",children:[(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(f.f,{variant:"contained",startIcon:(0,t.jsx)(P.default,{}),onClick:()=>w(!0),children:"Filters"}),(0,t.jsx)(c.f,{direction:"row",spacing:1,sx:{flexWrap:"wrap"},children:Object.keys(v).filter(e=>z.includes(e)).map(e=>{let r,i=null===(r=v[e])?null:({name:r?`Name is ${r}`:null,q:v.name?null:r?`Search is ${"string"==typeof r?r.replace(/%/g,""):r}`:null,status:void 0!==r?`Status is ${!0===r?"Published":"Draft"}`:null,createdAt:r?`Created at ${(0,n.default)(r).format("DD/MM/YYYY")}`:null,userId:v.FormUser?`Created by ${v.FormUser?.nameFirst} ${v.FormUser?.nameLast}`:null})[e]||null;return i&&(0,t.jsx)(p.f,{sx:{margin:"0px 0px 15px 0px",padding:"0.8vmin 0.5vmin"},label:i,onDelete:()=>L(e)},e)})})]}),(0,t.jsx)(c.f,{direction:"row",spacing:2,children:(0,t.jsx)(f.f,{variant:"contained",color:"secondary",onClick:W,children:"Create new form"})})]}),(0,t.jsxs)(d.f,{sx:{padding:"16px 0px",height:"calc(100% - 52px)",overflow:"hidden"},children:[(0,t.jsx)(u.f,{ml:2,variant:"h5",sx:{fontWeight:600,marginBottom:"15px"},children:"Form Builder"}),et?.length?(0,t.jsx)(g.f,{ref:H,loading:Y,columns:ee,refetch:R,rows:et,columnVisibilityModel:{},meta:N?.meta,autoHeight:!1,containerHeight:"calc(100% - 52px)"}):!Y&&(0,t.jsx)(y.f,{imageSrc:"/static/icons/no_locations_found.svg",...er})]})]})]})},N={userId:null,q:null,status:null,name:null,createdAt:null,filterType:"formbuilder_list"},Y=()=>(0,t.jsx)(H,{initialFilters:N});Y.getLayout=function(e){return(0,t.jsx)(r.f,{children:e})},e.s(["default",0,Y],645085)}]);