(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,485773,(e,t,r)=>{let s="/dashboard/tasks";(window.__NEXT_P=window.__NEXT_P||[]).push([s,()=>e.r(946008)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([s])})},795640,e=>{e.v(t=>Promise.all(["static/chunks/2_orui8n79wed.js"].map(t=>e.l(t))).then(()=>t(594366)))},667986,e=>{"use strict";var t=e.i(191788),r=e.i(203828);e.s(["f",0,function(e){let s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"create",{query:i,isReady:a}=(0,r.useRouter)(),n=(0,t.useRef)(!1),l=(0,t.useRef)(!1);return(0,t.useEffect)(()=>{if(!a)return;let t=!!i[s];!t||n.current||l.current||(e(null),n.current=!0),t||(n.current=!1,l.current=!1)},[e,i,s,a]),{open:(0,t.useCallback)(function(){let t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;l.current=!0,e(t)},[e])}}])},946008,e=>{"use strict";var t,r=e.i(391398),s=e.i(293965),i=e.i(191788),a=e.i(362537),n=e.i(203828),l=e.i(512057),o=e.i(891723),c=e.i(755548),d=e.i(800884),u=e.i(84961),m=e.i(88152),f=e.i(813843),h=e.i(115871),g=e.i(432171),p=e.i(776204),x=e.i(159080);let y=x.f`
  query GetTasksTable(
    $where: Task_bool_exp
    $limit: Int! = 50
    $offset: Int
    $orderBy: [Task_order_by!]
  ) {
    tasks: Task(where: $where, limit: $limit, offset: $offset, order_by: $orderBy) {
      id
      archived
      status
      priority
      statusLog
      meta
      relatedLinks
      title
      content
      dueDate
      createdAt
      updatedAt
      adminId
      userId
      assignedAccountId
      customerId
      supplierId
      locationId
      completion_by_customer
      recurrence_series_id
      recurrence_rule
      recurrence_modified
      assignedUser: AssignedUser {
        id
        fullName
      }
      customer: Customer {
        id
        name
      }
      tags: Taxonomy(
        where: {
          entity: { _eq: "Task" }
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
        }
      }
      jobId
    }
    meta: Task_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,j=x.f`
  query GetCustomerTasksTable(
    $where: Task_bool_exp
    $limit: Int! = 50
    $offset: Int
    $orderBy: [Task_order_by!]
  ) {
    tasks: Task(where: $where, limit: $limit, offset: $offset, order_by: $orderBy) {
      id
      status
      priority
      title
      dueDate
      createdAt
      completion_by_customer
      assignedUser: AssignedUser {
        id
        fullName
      }
    }
    meta: Task_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,_=x.f`
  mutation TaskPartialUpdate($id: Int!, $object: Task_set_input!) {
    update_Task_by_pk(pk_columns: { id: $id }, _set: $object) {
      id
      status
      priority
    }
  }
`;x.f`
  query GetTagsForTask($taskId: Int!, $q: String!, $limit: Int = 50, $offset: Int = 0) {
    tags: Taxonomy(
      where: {
        name: { _ilike: $q }
        status: { _eq: "active" }
        type: { _eq: "tags" }
        _not: { Taxonomy_Entities: { entity: { _eq: "Task" }, entityId: { _eq: $taskId } } }
      }
      limit: $limit
      offset: $offset
      order_by: { id: desc }
    ) {
      id
      name
      meta: clientMeta
    }
  }
`;var b=e.i(382461),v=e.i(239964),k=e.i(360364),w=e.i(740790),C=e.i(683125),T=e.i(652148),I=e.i(587369),D=e.i(515523),S=e.i(901004),A=e.i(152078),U=e.i(799083),$=e.i(824451),q=e.i(422411),M=e.i(877341),N=e.i(514707),R=e.i(594301),Y=e.i(722394),E=e.i(428424),O=e.i(655477),P=e.i(827010),W=e.i(106997),V=e.i(867586),F=e.i(593626);let G=[{label:"Yes",value:"yes"},{label:"No",value:"no"}],B=[{label:"Recurring only",value:"recurring"},{label:"Non-recurring",value:"non-recurring"}],L=w.f,z=e=>{let{open:t=!1,setOpen:s,filterForm:a,setFilterForm:n,customerView:l=!1}=e,{user:o}=(0,R.f)(),u=4*!!(0,I.f)("(max-width: 400px)"),[m,g]=(0,i.useState)(""),{control:p,handleSubmit:x,register:y,reset:j,setValue:_,watch:b}=(0,q.G)({defaultValues:a}),v=b("customerAccount"),[k,{loading:w,data:{items:C}={items:[]}}]=(0,M.f)(P.h,{variables:{accountId:o.adminId,limit:50,offset:0,q:""!==m?`%${m}%`:null}});return(0,i.useEffect)(()=>{t&&j(a)},[t,a,j]),(0,r.jsx)(K,{keepMounted:!0,open:t,onClose:()=>s(!1),children:(0,r.jsx)("form",{onSubmit:x(e=>{n(e),s(!1)}),children:(0,r.jsx)(H,{children:(0,r.jsxs)(L,{container:!0,rowGap:4,children:[(0,r.jsx)(L,{container:!0,children:(0,r.jsx)(L,{item:!0,xs:12,children:(0,r.jsx)(T.f,{fullWidth:!0,variant:"standard",color:"secondary",label:"Search...",name:"search",inputRef:y})})}),(0,r.jsxs)(L,{container:!0,columnSpacing:4,rowGap:u,children:[(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{control:p,name:"status",render:e=>{let{value:t,onChange:s}=e;return(0,r.jsx)(D.f,{multiple:!0,limitTags:1,color:"secondary",options:E.j,value:t||[],onChange:(e,t)=>{s(t)},renderOption:(e,t)=>(0,r.jsx)(S.f,{...e,children:(0,r.jsx)(d.f,{size:"small",label:t.label,icon:t.icon,sx:{color:t.color,bgcolor:t.bgcolor}})}),renderTags:(e,t)=>e.map((e,s)=>(0,r.jsx)(d.f,{size:"small",label:e.label,icon:e.icon,sx:{color:e.color,bgcolor:e.bgcolor},...t({index:s})})),renderInput:e=>(0,r.jsx)(T.f,{...e,variant:"standard",color:"secondary",label:"Select status"})})}})}),!l&&(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{name:"assignedUser",control:p,render:e=>{let{value:t,onChange:s}=e;return(0,r.jsx)(W.f,{value:t||null,onChange:(e,t)=>s(t),onOpen:()=>k(),loading:w,options:C,setSearch:g,isOptionEqualToValue:(e,t)=>e.value===t.value,textFieldProps:{color:"secondary",variant:"standard",label:"Assigned to"}})}})})]}),(0,r.jsxs)(L,{container:!0,columnSpacing:4,rowGap:u,children:[(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{control:p,name:"priority",render:e=>{let{value:t,onChange:s}=e;return(0,r.jsx)(D.f,{multiple:!0,limitTags:1,color:"secondary",options:E.s,value:t||[],onChange:(e,t)=>{s(t)},renderOption:(e,t)=>(0,r.jsx)(S.f,{...e,children:(0,r.jsxs)(f.f,{direction:"row",alignItems:"center",spacing:1,children:[t.icon,(0,r.jsxs)(h.f,{children:[" ",t.label]})]})}),renderTags:e=>e.map(e=>(0,r.jsxs)(f.f,{direction:"row",alignItems:"center",spacing:1,mr:1,children:[e.icon,(0,r.jsxs)(h.f,{children:[" ",e.label]})]})),renderInput:e=>(0,r.jsx)(T.f,{...e,variant:"standard",color:"secondary",label:"Select priority"})})}})}),(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{control:p,name:"dueDate",defaultValue:null,render:e=>(0,r.jsx)(Y.f,{...e,label:"Due date",format:"Do MMM YYYY",slotProps:{textField:{fullWidth:!0,variant:"standard",color:"secondary"}}})})})]}),!l&&(0,r.jsxs)(L,{container:!0,columnSpacing:4,rowGap:u,children:[(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(O.f,{control:p})}),(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{name:"customerAccount",control:p,defaultValue:null,render:e=>{let{value:t,onChange:s}=e;return(0,r.jsx)(V.f,{value:t||null,onChange:e=>{e?.value!==t?.value&&_("customerUser",null),s(e)}})}})})]}),!l&&(0,r.jsx)(L,{container:!0,columnSpacing:4,rowGap:u,children:(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{name:"customerUser",control:p,defaultValue:null,render:e=>{let{value:t,onChange:s}=e;return(0,r.jsx)(F.f,{customerAccountId:v?.value,value:t||null,onChange:s,helperText:""})}})})}),!l&&(0,r.jsxs)(L,{container:!0,columnSpacing:4,rowGap:u,children:[(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{name:"completionByCustomer",control:p,defaultValue:null,render:e=>{let{value:t,onChange:s}=e;return(0,r.jsx)($.f,{label:"Completed by customer",variant:"standard",color:"secondary",fullWidth:!0,options:[...G],value:G.find(e=>e.value===t)??null,onChange:(e,t)=>s(t?.value??null),disableClearable:!1})}})}),(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{name:"recurring",control:p,defaultValue:null,render:e=>{let{value:t,onChange:s}=e;return(0,r.jsx)($.f,{label:"Recurrence",variant:"standard",color:"secondary",fullWidth:!0,options:[...B],value:B.find(e=>e.value===t)??null,onChange:(e,t)=>s(t?.value??null),disableClearable:!1})}})})]}),!l&&(0,r.jsxs)(L,{container:!0,columnSpacing:4,rowGap:u,children:[(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{name:"assignedToMe",control:p,render:e=>{let{value:t,onChange:s}=e;return(0,r.jsx)(A.f,{control:(0,r.jsx)(U.f,{color:"secondary",checked:t,onChange:e=>s(e.target.checked)}),label:"Assigned to me"})}})}),(0,r.jsx)(L,{item:!0,xs:12,xs2:6,children:(0,r.jsx)(q.e,{name:"archived",control:p,render:e=>{let{value:t,onChange:s}=e;return(0,r.jsx)(A.f,{control:(0,r.jsx)(U.f,{color:"secondary",checked:t,onChange:e=>s(e.target.checked)}),label:"Show archived tasks"})}})})]}),(0,r.jsx)(L,{container:!0,item:!0,xs:12,children:(0,r.jsxs)(f.f,{width:"100%",direction:"row",justifyContent:"flex-end",spacing:2,children:[(0,r.jsx)(c.f,{variant:"contained",color:"danger",onClick:()=>void(n({}),j({}),s(!1)),children:"Cancel"}),(0,r.jsx)(c.f,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})})]})})})})},K=(0,N.f)(C.f)(()=>({display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"})),H=(0,N.f)(m.f)(()=>({padding:"24px",maxWidth:"700px",maxHeight:"100vh",overflowY:"scroll"}));var Q=e.i(265387),X=e.i(811179),Z=e.i(411331);let J=(e,t)=>{let{q:r,archived:s,status:i,priority:n,dueDate:l,assignedUserId:o,customerId:c,customerUserId:d,tags:u,recurring:m,completionByCustomer:f,recurrenceSeriesId:h}=e,g=!t?.customerView,p=null!=o&&null!=d&&o!==d,x=p?{assignedUserId:{_in:[]}}:null!=o?{assignedUserId:{_eq:o}}:null!=d?{assignedUserId:{_eq:d},AssignedUser:{Account_Users:{status:{_eq:"active"},Account:{type:{_eq:"customer"}},...null!=c&&{accountId:{_eq:c}}}}}:{};return{where:{_or:r?[{title:{_ilike:r}},{content:{_ilike:r}}]:void 0,archived:{_eq:s},...i?{status:{_in:i}}:null==f?{status:{_nin:[E.k.DONE]}}:{},priority:n?.length?{_in:n}:void 0,dueDate:l?{_gte:(0,a.default)(l).startOf("day").utc().toISOString(),_lte:(0,a.default)(l).endOf("day").utc().toISOString()}:void 0,...x,...null!=c&&!p&&{customerId:{_eq:c}},...null!=f&&{completion_by_customer:{_eq:f}},...g&&"recurring"===m&&{recurrence_series_id:{_is_null:!1}},...g&&"non-recurring"===m&&{recurrence_series_id:{_is_null:!0}},...g&&h&&{recurrence_series_id:{_eq:h}},...u&&u.length>0&&{Taxonomy:{Taxonomy:{id:{_in:u}}}},...t?.customerView&&null!=t.customerUserId&&null!=t.customerAccountId&&{assignedUserId:{_eq:t.customerUserId},customerId:{_eq:t.customerAccountId},archived:{_eq:!1}}}}},ee={yes:!0,no:!1};var et=e.i(128662),er=e.i(398038),es=e.i(667986),ei=e.i(122965),ea=e.i(10945),en=e.i(74633),el=e.i(505962),eo=e.i(511667),ec=e.i(974261),ed=e.i(604265);let eu=["GetTasksTable","GetCustomerTasksTable","GetTaskDetails"];var em=e.i(1893),ef=e.i(57538),eh=((t=eh||{}).CreatedAt="{'id': 'ORDER'}",t.Customer="{'Customer': {'name': 'ORDER'}}",t.AssignedTo="{'AssignedUser': {'nameFirst': 'ORDER'}}",t);let eg=e=>{let{initialFilters:t={archived:!1}}=e,s=(0,Z.f)(),x=(0,n.useRouter)(),{user:w}=(0,R.f)(),C=w?.accountType==="customer",T=!!(w?.id&&w?.accountType),I=C&&!!(w?.id&&w?.accountId),D=C?I:T,S=C?"customer_task_table":t.filterType??"task_table",[A,U]=(0,i.useState)(!1),[$,q]=(0,ea.f)({key:`filter-form-tasks-${S}`+(t.customerId?"-"+t.customerId:""),initialValue:{archived:!!t.archived},storageType:"sessionStorage"}),N=!C&&"string"==typeof x.query.recurrence_series_id&&x.query.recurrence_series_id||void 0,Y=(0,i.useMemo)(()=>({...((e,t)=>{let r,s,{customerView:i,userId:a}=t,n=i||e.assignedToMe?a:e.assignedUser?.value;return{status:e.status?.length?e.status.map(e=>{let{value:t}=e;return t}):null,priority:e.priority?.length?e.priority.map(e=>{let{value:t}=e;return t}):null,tags:e.tags?.length?e.tags.map(e=>{let{value:t}=e;return t}):null,assignedUserId:n,dueDate:e.dueDate??null,archived:!i&&!!e.archived,completionByCustomer:i?null:"string"==typeof(r=e.completionByCustomer)&&r in ee?ee[r]??null:null,recurring:"recurring"===(s=e.recurring)||"non-recurring"===s?s:null,customerId:e.customerAccount?.value??null,customerUserId:e.customerUser?.value??null,q:e.search?`%${e.search}%`:null}})($,{customerView:C,userId:w?.id}),recurrenceSeriesId:N}),[$,C,w?.id,N]),{reference:O,pagination:P,order:W}=(0,ei.f)({initialSort:[{item:'{"id": "ORDER"}',order:"desc"}]}),V=(0,i.useMemo)(()=>D?I&&w?.id!=null&&w?.accountId!=null?J(Y,{customerView:!0,customerUserId:w.id,customerAccountId:w.accountId}):J(Y,{customerView:!1}):{where:{}},[D,Y,I,w?.accountId,w?.id]),F=(0,i.useMemo)(()=>({...V,offset:P.offset,limit:P.limit,orderBy:W.length?W:[{id:"desc"}]}),[V,P.offset,P.limit,W]),G=(0,g.t)(y,{skip:!T||C,variables:F,fetchPolicy:"cache-and-network"}),B=(0,g.t)(j,{skip:!I,variables:F,fetchPolicy:"cache-and-network"}),L={aggregate:{totalCount:0}},K=C?B.data?.meta??L:G.data?.meta??L,H=C?B.loading:G.loading,eh=C?B.refetch:G.refetch,eg=!D||H,[ep]=(0,p.f)(_,{refetchQueries:["GetTasksTable"]}),{scopeDialogOpen:ex,futureSiblingCount:ey,deletingScope:ej,archiveTask:e_,confirmArchiveScope:eb,closeScopeDialog:ev}=function(e){let[t,r]=(0,i.useState)(!1),[s,a]=(0,i.useState)(0),[n,l]=(0,i.useState)(null),[o]=(0,M.f)(ed.Z),[c,{isLoading:d}]=(0,eo.f)(`/task/${n?.id??0}`,{queryKey:"recurring-task-archive-delete",method:"DELETE",baseUrl:ec.M,refetchQueries:eu,onCompleted:()=>{r(!1),l(null),e?.()}}),u=(0,i.useCallback)(async e=>{if(!e.recurrence_series_id)return!1;let{data:t}=await o({variables:{seriesId:e.recurrence_series_id,dueDate:e.dueDate}}),s=t?.siblingsAfter?.aggregate?.totalCount??0;return s>0&&(a(s),l(e),r(!0),!0)},[o]);return{scopeDialogOpen:t,futureSiblingCount:s,deletingScope:d,archiveTask:u,confirmArchiveScope:(0,i.useCallback)(async e=>{n&&await c({params:{scope:e}})},[c,n]),closeScopeDialog:(0,i.useCallback)(()=>{r(!1),l(null)},[])}}(()=>{eh()}),ek=(0,i.useCallback)(e=>{let{id:t}=e;s.show({content:C?(0,r.jsx)(em.f,{id:t,onUpdated:()=>eh()}):(0,r.jsx)(X.DetailsTaskForm,{id:t,close:s.close}),title:"Task Details",submitForm:C?void 0:"taskDetailsForm",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"100vw",lg:"90vw",lg2:"80vw",query:{id:t.toString()}})},[C,s,eh]),{open:ew}=(0,er.f)(ek,"id"),eC=(0,i.useCallback)(e=>{C||(e?.stopPropagation(),s.show({content:(0,r.jsx)(Q.f,{close:e=>{s.close(),eh(),ew({id:e})}}),title:"Create Task",xs3:"100vw",sm:"100vw",sm2:"80vw",sm3:"70vw",md2:"60vw",lg:"50vw",lg2:"40vw",query:{create:"true"}}))},[C,s,ew,eh]),{open:eT}=(0,es.f)(eC),eI=(0,i.useCallback)(e=>t=>{t.stopPropagation();let r=t.target;ep({variables:{id:e.id,object:{priority:r.value}}})},[ep]),eD=(0,i.useCallback)(e=>t=>{t.stopPropagation();let r=t.target;ep({variables:{id:e.id,object:{status:r.value}}})},[ep]),eS=(0,i.useCallback)(async(e,t)=>{t&&e.recurrence_series_id&&await e_(e)||ep({variables:{id:e.id,object:{archived:t}}})},[e_,ep]),eA=(0,i.useMemo)(()=>[{minWidth:120,field:"priority",headerName:"Priority",sortable:!0,renderCell:e=>{let t,{row:s}=e;return C?(t=E.s.find(e=>e.value===s.priority),(0,r.jsxs)(f.f,{direction:"row",alignItems:"center",spacing:1,children:[t?.icon,(0,r.jsx)(h.f,{children:t?.label})]})):(0,r.jsx)(b.f,{selectProps:{input:(0,r.jsx)(u.V,{})},withoutSelectIcon:!0,inputComponent:"textWithIcon",selectComponent:"textWithIcon",options:E.s,value:s.priority,onChange:eI(s)})}},{minWidth:200,flex:1,field:"title",headerName:"Task",sortable:!1,renderCell:e=>{let{row:t}=e;return(0,r.jsxs)(f.f,{direction:"row",alignItems:"center",children:[(0,r.jsx)(h.f,{mr:1,children:t.title}),C?t.tags?.map(e=>{let{tag:t}=e;return(0,r.jsx)(d.f,{size:"small",label:t.name,sx:{mr:.5}},t.id)}):(0,r.jsx)(k.f,{row:t,entity:"Task",refetchQueries:["GetTasksTable"]})]})}},{minWidth:160,field:"{'id': 'ORDER'}",headerName:"Created date",sortable:!0,renderCell:e=>{let{row:t}=e;return(0,a.default)(t.createdAt).format("YYYY-MM-DD")}},{minWidth:160,field:"dueDate",headerName:"Due date",sortable:!0,renderCell:e=>{let{row:t}=e;return(0,a.default)(t.dueDate).isSame((0,a.default)(),"day")?(0,r.jsx)(h.f,{sx:{color:"info.main"},children:(0,a.default)(t.dueDate).format("YYYY-MM-DD")}):(0,a.default)(t.dueDate).isBefore((0,a.default)(),"day")?(0,r.jsx)(h.f,{sx:{color:"danger.main"},children:(0,a.default)(t.dueDate).format("YYYY-MM-DD")}):(0,r.jsx)(h.f,{children:(0,a.default)(t.dueDate).format("YYYY-MM-DD")})}},...C?[]:[{minWidth:160,field:"{'Customer': {'name': 'ORDER'}}",headerName:"Customer",sortable:!0,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(h.f,{children:t.customer})}},{minWidth:160,field:"customerUserName",headerName:"Customer user",sortable:!1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(h.f,{children:t.customerUserName})}}],{minWidth:120,field:"{'AssignedUser': {'nameFirst': 'ORDER'}}",headerName:"Assigned to",sortable:!0,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(h.f,{children:t.assignedTo})}},{minWidth:120,field:"status",headerName:"Status",sortable:!0,renderCell:e=>{let t,{row:s}=e;return(0,r.jsxs)(f.f,{direction:"row",alignItems:"center",sx:{gap:.5,width:"fit-content",maxWidth:"100%"},children:[C?(t=E.j.find(e=>e.value===s.status))?(0,r.jsx)(d.f,{size:"small",label:t.label,icon:t.icon,sx:{color:t.color,bgcolor:t.bgcolor}}):(0,r.jsx)(h.f,{children:s.status}):(0,r.jsx)(b.f,{formControl:{sx:{width:"auto",minWidth:0,flexShrink:0,"& .MuiInputBase-root":{width:"auto"},"& .MuiSelect-select":{display:"flex",alignItems:"center",py:0,pr:"0 !important"}}},selectProps:{input:(0,r.jsx)(u.V,{})},withoutSelectIcon:!0,inputComponent:"chip",selectComponent:"chip",options:E.j,value:s.status,onChange:eD(s)}),!C&&s.completion_by_customer&&s.status===E.k.DONE&&(0,r.jsx)(d.f,{size:"small",label:"COMPLETED BY CUSTOMER",sx:{flexShrink:0,bgcolor:"#1565C0",color:"#fff",fontWeight:700,fontSize:"0.65rem"}})]})}},{width:50,field:"actions",headerName:"Actions",sortable:!1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(v.f,{row:t,actionsData:e=>{let t=[];return t.push({icon:"info",onClick:t=>{t.stopPropagation(),ew({id:e.id})},tooltip:"Info"}),C||(e.archived?t.push({icon:"unarchive",onClick:t=>{t.stopPropagation(),eS(e,!1)},tooltip:"Unarchive"}):t.push({icon:"archive",onClick:t=>{t.stopPropagation(),eS(e,!0)},tooltip:"Archive"})),t}})}}],[eI,eS,eD,C,ew]),eU=(0,i.useMemo)(()=>C?(B.data?.tasks??[]).map(e=>({id:e.id,archived:!1,priority:e.priority,title:e.title,createdAt:e.createdAt,dueDate:e.dueDate,assignedTo:e.assignedUser?.fullName,status:e.status,completion_by_customer:e.completion_by_customer})):(G.data?.tasks??[]).map(e=>({id:e.id,archived:!!e.archived,priority:e.priority,title:e.title,createdAt:e.createdAt,dueDate:e.dueDate,customer:e.customer?.name,customerUserName:(0,ef.f)(e)?e.assignedUser?.fullName:void 0,assignedTo:e.assignedUser?.fullName,status:e.status,completion_by_customer:e.completion_by_customer,recurrence_series_id:e.recurrence_series_id,tags:e.tags})),[G.data?.tasks,B.data?.tasks,C]),e$=(0,i.useMemo)(()=>!eU.length&&(Y?.q||!C&&Y?.assignedUserId||!C&&Y?.customerId||!C&&Y?.customerUserId||Y?.status?.length||Y?.priority?.length||Y?.dueDate||Y?.tags?.length||!C&&Y?.archived)?{title:"No results",subtitleFirstLine:"The filters you have applied have returned no results",subtitleSecondLine:"Please amend and try again if necessary."}:C?{title:"No tasks for you yet.",subtitleFirstLine:"When an admin assigns you a task it will show up here."}:{title:"No tasks to do!",subtitleFirstLine:"Congratulations! You don't have any tasks to complete.",subtitleSecondLine:"To create task for you or someone else, click the button below.",buttonText:"Create a task",onAction:eT},[Y,C,eT,eU]);return(0,r.jsxs)(f.f,{width:"100%",spacing:2,sx:{height:"calc(100% - 58px)"},children:[(0,r.jsxs)(f.f,{width:"100%",direction:"row",justifyContent:"space-between",children:[(0,r.jsx)(c.f,{variant:"contained",startIcon:(0,r.jsx)(o.default,{}),onClick:()=>U(!0),children:"Filters"}),(0,r.jsx)(f.f,{direction:"row",spacing:2,children:!C&&(0,r.jsx)(c.f,{variant:"contained",color:"secondary",onClick:eT,children:"Create Task"})})]}),(0,r.jsxs)(m.f,{sx:{paddingTop:"16px",paddingBottom:"16px",height:"100%"},children:[(0,r.jsxs)(f.f,{direction:"row",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:1,children:[(0,r.jsx)(h.f,{ml:2,variant:"h5",sx:{fontWeight:600},children:"Tasks"}),Y.recurrenceSeriesId&&!C&&(0,r.jsx)(d.f,{label:`Series: ${Y.recurrenceSeriesId.slice(0,8)}`,onDelete:()=>{let{recurrence_series_id:e,...t}=x.query;x.replace({pathname:x.pathname,query:t},void 0,{shallow:!0})},deleteIcon:(0,r.jsx)(l.default,{}),sx:{mr:2}})]}),(0,r.jsx)(z,{filterForm:$,setFilterForm:q,open:A,setOpen:U,customerView:C}),eU.length||eg?(0,r.jsx)(en.s,{...O,stateKey:`tasks-${S}`,autoHeight:!1,loading:eg,columns:eA,rows:eU,totalCount:K.aggregate.totalCount,onRowClick:e=>{let{row:t}=e;return ew({id:t.id})},containerHeight:"calc(100% - 32px)",columnVisibilityModel:{}}):(0,r.jsx)(et.f,{imageSrc:"/static/icons/no_tasks_found.svg",...e$})]}),(0,r.jsx)(el.f,{open:!C&&ex,mode:"archive",futureSiblingCount:ey,onClose:ev,onConfirm:eb,loading:ej})]})},ep=()=>(0,r.jsx)(eg,{initialFilters:{archived:!1,filterType:"task_table"}});ep.getLayout=function(e){return(0,r.jsx)(s.f,{children:e})},e.s(["default",0,ep],946008)}]);