(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,315204,(e,t,a)=>{let n="/dashboard/users";(window.__NEXT_P=window.__NEXT_P||[]).push([n,()=>e.r(373398)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([n])})},215843,e=>{"use strict";var t=e.i(391398),a=e.i(222351),n=e.i(377198);e.s(["f",0,e=>{let{file:r,...o}=e,s=(0,n.f)(r);return(0,t.jsx)(a.f,{src:s,...o})}])},122989,e=>{"use strict";var t=e.i(391398),a=e.i(280445),n=e.i(668921),r=e.i(231637),o=e.i(901004),s=e.i(539117),i=e.i(471973);let l=(0,a.f)(n.f)(()=>({"&.MuiFormControl-root":{display:"flex",flexDirection:"column",alignItems:"flex-start"}})),c=(0,a.f)(r.f)(e=>{let{theme:t,variant:a}=e;return{"&.MuiFormLabel-root.MuiInputLabel-root.Mui-focused":{color:t.palette.secondary.main},..."outlined"===a&&{backgroundColor:"#fff",padding:"2px 6px 0",marginLeft:"-5px"}}});e.s(["f",0,e=>{let{fullWidth:a,variant:n,label:r,options:u,value:d,onChange:m,helperText:f,error:h,hideLabel:p,renderOption:x,...g}=e;return(0,t.jsxs)(l,{variant:n,fullWidth:a,error:h,hiddenLabel:p,children:[!p&&(0,t.jsx)(c,{variant:n,children:r}),(0,t.jsx)(s.f,{fullWidth:a,displayEmpty:!0,value:d||"",onChange:m,sx:{position:"relative"},renderValue:()=>{let e=u.find(e=>e.value===d);return e?e.label:""},error:h,...g,children:u.length?u.map(e=>(0,t.jsx)(o.f,{value:e.value,disabled:e.disabled,children:x?x(e):e.label},e.value)):(0,t.jsx)(o.f,{disabled:!0,value:"",children:"No options"})}),f&&(0,t.jsx)(i.f,{error:h,children:f})]})}])},894842,e=>{"use strict";e.s(["f",0,e=>e&&!e.allowed?e.reason:void 0])},436703,e=>{"use strict";e.s(["f",0,e=>{let t=e&&e.length>0&&e.find(e=>e.medium?.category==="avatar");if(!t)return null;let a=t?.medium?.meta?.thumbnails,n=a?.find?.(e=>"small"===e.name);return n?.relativePath||t.medium.filename||null}])},588964,e=>{"use strict";var t=e.i(391398),a=e.i(691567),n=e.i(668921),r=e.i(152078),o=e.i(471973),s=e.i(606255),i=e.i(984636),l=e.i(530252),c=e.i(813843),u=e.i(115871),d=e.i(544005);let m={options:[],error:!1,helperText:"",stackProps:{},formControlProps:{},labelLeft:!1},f=e=>{let a=(0,d.f)(e,m),{label:f,options:p,error:x,helperText:g,stackProps:b={},formControlProps:y={},labelLeft:v}=a,_=e=>{let{children:a}=e;return(0,t.jsx)(t.Fragment,{children:a})};return(0,t.jsxs)(n.f,{sx:{m:3},error:x,variant:"standard",...y,children:[(0,t.jsxs)(c.f,{...v&&h,children:[f&&(0,t.jsx)(s.f,{id:"radio-group",color:"secondary",children:f}),(0,t.jsx)(i.f,{...a,"aria-labelledby":"radio-group",children:(0,t.jsx)(c.f,{...b,children:p.map(e=>{let{value:a,label:n,icon:o,ParentComponent:s=_}=e;return(0,t.jsx)(s,{children:(0,t.jsx)(r.f,{value:a,control:(0,t.jsx)(l.f,{color:"secondary"}),label:(0,t.jsxs)(c.f,{direction:"row",alignItems:"center",spacing:1,children:[o,(0,t.jsx)(u.f,{children:n})]})})})})})})]}),(0,t.jsx)(o.f,{children:g})]})};f.propTypes={label:a.default.string,options:a.default.arrayOf(a.default.shape({label:a.default.string.isRequired,value:a.default.any.isRequired,ParentComponent:a.default.elementType})),error:a.default.bool,helperText:a.default.string,stackProps:a.default.object,formControlProps:a.default.object,labelLeft:a.default.bool};let h={direction:"row",alignItems:"center",flexWrap:"wrap",spacing:1};e.s(["f",0,f])},39059,e=>{"use strict";var t=e.i(159080);let a=t.f`
  query GetUsers(
    $accountId: Int
    $accountType: String
    $date: timestamptz
    $limit: Int
    $offset: Int
    $q: String
    $orderBy: User_order_by!
    $status: String
  ) {
    users: User(
      limit: $limit
      offset: $offset
      where: {
        Account_Users: { Account: { id: { _eq: $accountId }, type: { _eq: $accountType } } }
        createdAt: { _eq: $date }
        _or: [{ email: { _ilike: $q } }, { fullName: { _ilike: $q } }]
        status: { _eq: $status }
      }
      order_by: [$orderBy]
    ) {
      id
      name: nameFirst
      nameFirst
      nameLast
      phone
      status
      email
      createdAt
      meta
      invoiceThreshold
      quoteThreshold
      media: Media {
        id
        medium: Medium {
          id
          category
          filename
          meta
          type
        }
      }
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
        userLocations: User_Account_Locations {
          accountLocationId
        }
      }
    }
    meta: User_aggregate(
      where: {
        Account_Users: { Account: { id: { _eq: $accountId }, type: { _eq: $accountType } } }
        createdAt: { _eq: $date }
        fullName: { _ilike: $q }
        status: { _eq: $status }
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,n=t.f`
  query GetUser($id: Int!) {
    user: User_by_pk(id: $id) {
      id
      fullName
      name: nameFirst
      nameFirst
      nameLast
      phone
      status
      email
      createdAt
      meta
      invoiceThreshold
      quoteThreshold
      media: Media {
        id
        medium: Medium {
          id
          category
          filename
          meta
          type
        }
      }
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
`,r=t.f`
  fragment UserFields on User {
    id
    email
    nameFirst
    nameLast
    fullName
    phone
    status
  }
`,o=t.f`
  query getAccountMeta($id: Int!) {
    account: Account_by_pk(id: $id) {
      meta
    }
  }
`,s=t.f`
  query user($id: Int!) {
    user: User_by_pk(id: $id) {
      meta
      invoiceThreshold
      quoteThreshold
    }
  }
`,i=t.f`
  query GetAccountUserMeta($userId: Int!, $accountId: Int!) {
    accountUser: Account_User(where: { userId: { _eq: $userId }, accountId: { _eq: $accountId } }) {
      meta
    }
  }
`,l=t.f`
  mutation UpdateAccountUserByUserIdAccoutId(
    $userId: Int!
    $accountId: Int!
    $changes: Account_User_set_input!
  ) {
    update_Account_User(
      where: { userId: { _eq: $userId }, accountId: { _eq: $accountId } }
      _set: $changes
    ) {
      returning {
        id
      }
    }
  }
`,c=t.f`
  query GetAccountLocations($accountId: Int, $limit: Int, $offset: Int) {
    location: Location(
      offset: $offset
      limit: $limit
      where: {
        Account_Locations: {
          accountId: { _eq: $accountId }
          Account: { type: { _eq: "customer" } }
        }
      }
    ) {
      id
      name
      accountLocations: Account_Locations(where: { accountId: { _eq: $accountId } }) {
        id
      }
      addresses: Addresses(where: { entity: { _eq: "Location" }, registered: { _eq: true } }) {
        id
        status
        address: Address {
          id
          name
          addressLine1
          postCode
        }
      }
    }
    meta: Location_aggregate(
      where: {
        Account_Locations: {
          accountId: { _eq: $accountId }
          Account: { type: { _eq: "customer" } }
        }
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`;e.s(["u",0,c,"q",0,o,"_",0,i,"x",0,n,"k",0,a,"f",0,s,"l",0,l,"V",0,r])},207646,e=>{"use strict";e.s(["f",0,[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]])},292802,e=>{"use strict";e.s(["f",0,[{label:"Owner",value:"owner"},{label:"Manager",value:"manager"},{label:"User",value:"user"}]])},697871,e=>{"use strict";var t=e.i(391398),a=e.i(191788),n=e.i(432171),r=e.i(422411),o=e.i(424894),s=e.i(738251),i=e.i(799083),l=e.i(76381),c=e.i(813843),u=e.i(652148),d=e.i(115871),m=e.i(56271),f=e.i(577372),h=e.i(403901),p=e.i(588964),x=e.i(546788),g=e.i(594301),b=e.i(21557),y=e.i(510447),v=e.i(894842),_=e.i(494575),C=e.i(498813),j=e.i(39059),I=e.i(219281),$=e.i(824451),w=e.i(292802),q=e.i(74633);e.i(167241);var A=e.i(256829),k=e.i(164056),L=e.i(658524),T=e.i(159974),U=e.i(589200),S=e.i(524057),N=e.i(207646),F=e.i(255419);let P=e=>{let{showStatus:a=!1,emailDisabled:n=!1,emailRefusal:o}=e,{control:s,formState:{errors:i}}=(0,r.M)();return(0,t.jsxs)(c.f,{width:"100%",gap:1,children:[(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(r.e,{name:"nameFirst",control:s,defaultValue:"",render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(k.f,{variant:"standard",color:"secondary",label:"First name",value:a,onChange:n,error:!!i?.nameFirst,fullWidth:!0})}}),(0,t.jsx)(r.e,{name:"nameLast",control:s,defaultValue:"",render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(k.f,{variant:"standard",color:"secondary",label:"Last name",value:a,onChange:n,error:!!i?.nameLast,fullWidth:!0})}})]}),(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(r.e,{name:"email",control:s,defaultValue:"",render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(k.f,{variant:"standard",color:"secondary",label:"Email",type:"email",value:a,onChange:r,disabled:n,error:!!i?.email,helperText:o,FormHelperTextProps:F.f,fullWidth:!0})}}),(0,t.jsx)(r.e,{name:"phone",control:s,defaultValue:"",render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(k.f,{variant:"standard",color:"secondary",label:"Mobile",value:a,onChange:n,error:!!i?.phone,fullWidth:!0})}})]}),a&&(0,t.jsx)(r.e,{name:"status",control:s,defaultValue:"active",render:e=>{let{value:a,onChange:n}=e;return(0,t.jsxs)(U.f,{variant:"standard",color:"secondary",fullWidth:!0,children:[(0,t.jsx)(S.f,{children:"Status"}),(0,t.jsx)(L.f,{value:a,onChange:n,error:!!i?.status,children:N.f.map(e=>(0,t.jsx)(T.f,{value:e.value,children:e.label},e.value))})]})}}),(0,t.jsx)(r.e,{name:"userId",control:s,defaultValue:null,render:e=>(0,t.jsx)("input",{type:"hidden",...e})})]})};var M=e.i(122965),W=e.i(159080);let E=W.f`
  query GetUserEditOffCanvas($userId: Int!, $accountId: Int, $includeAccount: Boolean!) {
    user: User_by_pk(id: $userId) {
      id
      name: nameFirst
      nameFirst
      nameLast
      phone
      status
      email
      createdAt
      meta
      invoiceThreshold
      quoteThreshold
      accounts: Account_Users(where: { accountId: { _eq: $accountId } })
        @include(if: $includeAccount) {
        id
        role
        position
        isContact
        status
        modules
        account: Account {
          id
          name
          type
        }
        userLocations: User_Account_Locations(
          where: { Account_Location: { accountId: { _eq: $accountId } } }
        ) {
          accountLocationId
        }
      }
    }
  }
`,B=W.f`
  query GetAdminUserLocations($accountId: Int, $q: String, $limit: Int, $offset: Int) {
    location: Location(
      offset: $offset
      limit: $limit
      where: {
        Account_Locations: { Account: { Admins: { adminId: { _eq: $accountId } } } }
        _or: [
          { name: { _ilike: $q } }
          { Customer: { name: { _ilike: $q } } }
          { Addresses: { Address: { city: { _ilike: $q } }, entity: { _eq: "Location" } } }
          { Addresses: { Address: { postCode: { _ilike: $q } }, entity: { _eq: "Location" } } }
        ]
      }
    ) {
      id
      name
      customer: Customer {
        id
        name
      }
      accountLocations: Account_Locations {
        id
      }
      addresses: Addresses(where: { entity: { _eq: "Location" }, registered: { _eq: true } }) {
        id
        status
        address: Address {
          id
          name
          addressLine1
          postCode
        }
      }
    }
    meta: Location_aggregate(
      where: {
        Account_Locations: { Account: { Admins: { adminId: { _eq: $accountId } } } }
        _or: [
          { name: { _ilike: $q } }
          { Customer: { name: { _ilike: $q } } }
          { Addresses: { Address: { city: { _ilike: $q } }, entity: { _eq: "Location" } } }
          { Addresses: { Address: { postCode: { _ilike: $q } }, entity: { _eq: "Location" } } }
        ]
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,R=W.f`
  query GetAdminAccountAllLocationIds($accountId: Int!) {
    location: Location(
      where: { Account_Locations: { Account: { Admins: { adminId: { _eq: $accountId } } } } }
      limit: 10000
    ) {
      id
    }
  }
`,H=W.f`
  query GetAccountUserRestrictedLocations($accountUserId: Int!) {
    restrictedLocations: Location_Account_User(where: { accountUserId: { _eq: $accountUserId } }) {
      id
      locationId
    }
  }
`,O=["customer_user","admin_user"],G=[{label:"Yes",value:"yes"},{label:"No",value:"no"}],V=[],D=[],Y=e=>Object.values(e).flatMap(e=>{if(!e||"object"!=typeof e)return[];if("type"in e){let{message:t}=e;return t?[t]:[]}return Y(e)}),K={title:{fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"},locationError:{border:0,borderColor:_.f.COLOUR.danger,borderLeftWidth:"0.25rem",borderStyle:"solid",borderRadius:"0.25rem",m:0,pl:1},radioGroup:{direction:"row",spacing:0,m:0},radioGroupError:{borderLeft:"3px solid #d32f2f",direction:"row",spacing:0,m:0,pl:1}};e.s(["f",0,e=>{let{userId:_,accountId:k,accountType:L,submit:T}=e,{hasRole:U,user:S}=(0,g.f)(),N=(0,b.f)(),F=(0,a.useMemo)(()=>_?[_]:V,[_]),W=(0,a.useMemo)(()=>!_&&k?[Number(k)]:D,[_,k]),{emailOf:Q,statusOf:z,mayAddUser:J}=(0,y.f)(F,W),X=_?Q(_):void 0,{reference:Z,pagination:ee}=(0,M.f)(),et=U(["admin_owner","admin_manager"]),ea=!(U("admin_user")&&"admin"===L),en=_?z(_,k?Number(k):null)?.allowed===!0:!!k&&J(Number(k)),[er,eo]=(0,a.useState)(!0),[es,ei]=(0,a.useState)(""),[el,ec]=(0,a.useState)(!1),[eu,ed]=(0,a.useState)(!1),[em,ef]=(0,a.useState)(""),[eh,ep]=(0,a.useState)(null),[ex,eg]=(0,a.useState)(!1),eb=(0,a.useRef)(!1),ey=[...w.f];switch(L){case"supplier":ey.push({label:"Operative",value:"contractor"});break;case"admin":ey.push({label:"Helpdesk",value:"helpdesk"})}let ev=!k||"customer"!==L,{data:e_,loading:eC}=(0,n.t)(C.a,{skip:ev,variables:{accountId:k,excludeUserId:_??-1}}),ej="customer"===L&&!!k&&!ev&&!eC&&!((e_?.accountUsers?.length??0)>0),eI="customer"===L&&!!k,e$=(0,r.G)({defaultValues:{id:_,accountId:k,position:null,role:null,isContact:void 0,location:void 0},resolver:(0,o.yupResolver)(x.f),context:{hasRole:(0,I.G)(L,U)&&!!k,showStatus:en,hasLocation:!O.includes(S.role)&&O.includes(es),adminImplicitLocations:"admin"===L&&"admin_user"===es&&!_&&!ex,hasOneOwner:er,isCustomerAccount:eI,mustKeepContactUser:ej,contactRulesStillLoading:eI&&eC}}),{control:ew,errors:eq,handleSubmit:eA,watch:ek,reset:eL,setValue:eT}=e$,eU=ek("role"),eS=ek("location");(0,a.useEffect)(()=>{eU?.value&&ei(`${L}_${eU?.value}`)},[L,eU?.value]);let{data:{user:eN}={user:null},loading:eF}=(0,n.t)(E,{skip:!_,variables:{userId:_,accountId:k,includeAccount:!!k},onCompleted:e=>{let{user:t}=e;if(!t)return;let a=t.accounts?.find(e=>{let{account:t}=e;return t.id===Number(k)}),n={id:t.id,accountId:a?.account.id||k||null,nameFirst:t.nameFirst||"",nameLast:t.nameLast||"",email:t.email||"",phone:t.phone||"",invoiceThreshold:t.invoiceThreshold,quoteThreshold:t.quoteThreshold,position:null,isContact:"",status:t.status||"active",meta:t.meta,...a?{accountUserId:a.id,accountId:a.account.id,role:ey?.find?.(e=>e?.value===a?.role),position:a.position||null,isContact:!0===a.isContact?"yes":"no",status:a.status||"active",location:"admin"===L&&"user"===a.role?void 0:a.userLocations.map(e=>e.accountLocationId),modules:a.modules}:{}};ec(!0),eL(n),ei(`${L}_${n.role?.value||""}`),ep(n.accountUserId||null)}});(0,n.t)(C.R,{skip:!k,variables:{accountId:k,userId:_},onCompleted:e=>{let{accountUsers:t}=e;eo(!(t.length>0))}});let eP="admin_user"===es,eM=null!=f.f[es]&&_!==S.id&&ea,{data:eW}=(0,n.t)(R,{skip:!eP||null==k,variables:{accountId:k}}),eE=(0,a.useMemo)(()=>eW?.location?.map(e=>e.id)??[],[eW]),{data:{restrictedLocations:eB=[]}={restrictedLocations:[]},loading:eR}=(0,n.t)(H,{skip:!eP||!eh,variables:{accountUserId:eh}});(0,a.useEffect)(()=>{eP?!eh||eR||eu||(eT("location",eB.map(e=>e.locationId)),ed(!0)):ed(!1)},[eh,eu,eP,eB,eR,eT]),(0,a.useEffect)(()=>{!eb.current||eP||_||(eT("location",void 0),eg(!1)),eb.current=eP},[eP,eT,_]);let{data:{location:eH,meta:eO}={location:[],meta:{aggregate:{totalCount:0}}},loading:eG}=(0,n.t)(j.u,{skip:eP||!k,variables:{accountId:k,...ee}}),{data:{location:eV,meta:eD}={location:[],meta:{aggregate:{totalCount:0}}},loading:eY}=(0,n.t)(B,{skip:!eP||!k,variables:{accountId:k,q:""!==em?`%${em}%`:null,...ee}}),eK=eP?eV:eH,eQ=eP?eD:eO,ez=eP?eY:eG,eJ="admin"===L&&eP&&!_&&!ex,eX=(0,a.useCallback)(e=>t=>{eP&&eg(!0),t.target.checked?eT("location",[...new Set([...eS??[],e])]):eT("location",(eS??[]).filter(t=>t!==e))},[eP,eS,eT]),eZ=(0,a.useMemo)(()=>[{sortable:!1,minWidth:10,field:"id",headerName:"",renderHeader:()=>{if(!eP||0===eE.length)return null;let e=Array.isArray(eS)?eS:[],a=eE.length>0&&eE.every(t=>e.includes(t)),n=e.length>0;return eJ?(0,t.jsx)(i.f,{color:"secondary",checked:!1,indeterminate:!1,onChange:e=>{e.target.checked&&(eg(!0),eT("location",[...eE]))},inputProps:{"aria-label":"Select all locations"}}):(0,t.jsx)(i.f,{color:"secondary",checked:a,indeterminate:n&&!a,onChange:e=>{eg(!0),e.target.checked?eT("location",[...eE]):eT("location",[])},inputProps:{"aria-label":"Select all locations"}})},renderCell:e=>{let{row:a}=e;return a.id?(0,t.jsx)(i.f,{color:"secondary",checked:!eJ&&!!eS?.includes(a.id),onChange:eX(a.id)}):null}},{sortable:!1,flex:1,field:"name",headerName:"Name"},{sortable:!1,flex:1,field:"address",headerName:"Address",renderCell:e=>{let{row:a}=e;return a.address?(0,t.jsxs)(c.f,{children:[(0,t.jsx)(d.f,{children:a.address.addressLine1}),(0,t.jsx)(d.f,{children:a.address.postCode})]}):(0,t.jsx)(d.f,{children:"Please add"})}},...eP?[{sortable:!1,flex:1,field:"customer",headerName:"Customer",renderCell:e=>{let{row:a}=e;return a.customerId&&a.customer?(0,t.jsx)(A.f,{color:"secondary",href:`/dashboard/customers/view?id=${a.customerId}`,onClick:e=>e.stopPropagation(),children:a.customer}):null}}]:[]],[eE,eJ,eP,eS,eX,eg,eT]),e0=(0,a.useMemo)(()=>(eK??[]).map(e=>({id:eP?e.id:e.accountLocations?.[0]?.id,name:e.name,customer:e.customer?.name,customerId:e.customer?.id,address:e.addresses?.[0]?.address})),[eP,eK]);if(eF)return(0,t.jsx)(c.f,{sx:{width:"100%",alignItems:"center"},children:(0,t.jsx)(l.f,{color:"secondary"})});let e1={id:(0,I.G)(L,U)};return(0,t.jsx)(r.p,{...e$,children:(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:eA(e=>{let t="admin"===L&&eP&&!_&&!ex&&ea&&eE.length>0?{...e,location:[...eE]}:e,a=eM?(0,h.f)(e.modules,f.f[es]?.map(e=>e.name)??[]):void 0;T(a?{...t,modules:a}:t)},e=>{N.show({content:`The user was not saved: ${Y(e).join("; ")}`,severity:"error"})}),children:[(0,t.jsx)(P,{showStatus:en,emailDisabled:!!_&&X?.allowed!==!0,emailRefusal:(0,v.f)(X)}),k&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.f,{paddingTop:1,children:[(0,I.G)(L,U)&&(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(r.e,{name:"role",control:ew,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)($.f,{value:a,onChange:(e,t)=>n(t),label:"Role",options:ey,variant:"standard",color:"secondary",error:!!eq?.role,helperText:eq?.role?.message||eq?.role?.value?.message})}},el?"role-edit-mode":"role-create-mode")}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(r.e,{name:"position",control:ew,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(u.f,{fullWidth:!0,value:a||"",onChange:e=>n(e.target.value||null),InputLabelProps:{shrink:!!a},label:"Position / Job title",variant:"standard",color:"secondary"})}})}),(0,I.u)({accountType:L,role:eU?.value,hasRole:U})&&eN?.id!==S.id&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(r.e,{name:"invoiceThreshold",control:ew,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(u.f,{fullWidth:!0,value:a,onChange:n,InputLabelProps:{shrink:!!a},label:"Threshold limit / Invoice",variant:"standard",color:"secondary"})}})}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(r.e,{name:"quoteThreshold",control:ew,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(u.f,{fullWidth:!0,value:a,onChange:n,InputLabelProps:{shrink:!!a},label:"Threshold limit / Quote",variant:"standard",color:"secondary"})}})})]}),(0,t.jsxs)(c.f,{marginBottom:1,paddingTop:1,children:[(0,t.jsx)(d.f,{sx:K.title,children:"Contact user"}),(0,t.jsx)(r.e,{name:"isContact",control:ew,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(p.f,{formControlProps:{sx:{m:0}},stackProps:eq.isContact?K.radioGroupError:K.radioGroup,error:!!eq.isContact,value:a,onChange:n,options:G,labelLeft:!0,helperText:eq.isContact?.message})}},el?"contact-edit-mode":"contact-create-mode")]}),eM&&(0,t.jsx)(m.f,{role:es})]}),O.includes(es)&&_!==S.id&&ea&&(0,t.jsxs)(s.f,{sx:eq.location?K.locationError:{},children:[(0,t.jsx)(d.f,{sx:K.title,children:"Locations"}),eP&&et&&(0,t.jsx)(u.f,{fullWidth:!0,value:em,onChange:e=>{ef(e.target.value),Z.onTableStateChange(e=>({...e,currentPage:0}))},InputLabelProps:{shrink:!!em},label:"Search locations",variant:"standard",color:"secondary",sx:{mb:1}}),(0,t.jsx)(q.s,{...Z,columnVisibilityModel:e1,totalCount:eQ.aggregate.totalCount,columns:eZ,loading:ez,rows:e0,autoHeight:!0}),(0,t.jsx)(r.e,{control:ew,name:"location",render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:n})}})]})]}),_&&(0,t.jsx)(r.e,{control:ew,name:"id",render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:n})}}),k&&(0,t.jsx)(r.e,{control:ew,name:"accountId",render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:n})}}),eh&&(0,t.jsx)(r.e,{control:ew,name:"accountUserId",render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:n})}})]})})}],697871)},56271,577372,403901,546788,498813,219281,e=>{"use strict";var t=e.i(391398),a=e.i(813843),n=e.i(115871);let r=[{label:"Job reports",name:"jobReports"},{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"}],o=[{label:"Job history (All)",name:"jobHistoryAll"},{label:"Job history (Supplier account)",name:"jobHistorySupplier"}],s={customer_user:r,admin_user:r,supplier_owner:o,supplier_manager:o,supplier_user:o,supplier_contractor:[{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"},...o]};e.s(["f",0,s],577372);var i=e.i(191788),l=e.i(422411),c=e.i(152078),u=e.i(799083),d=e.i(738251);let m={fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"};e.s(["f",0,e=>{let{role:r}=e,{control:o,watch:f,setValue:h}=(0,l.M)(),p=!!f("modules.jobHistoryAll"),x=(0,i.useMemo)(()=>s[r]||[],[r]);return(0,i.useEffect)(()=>{p&&h("modules.jobHistorySupplier",!1,{shouldDirty:!0})},[p,h]),(0,t.jsxs)(d.f,{children:[(0,t.jsx)(n.f,{sx:m,children:"Permissions"}),(0,t.jsx)(a.f,{direction:"row",flexWrap:"wrap",alignItems:"center",useFlexGap:!0,sx:{gap:1,rowGap:.5},children:x.map(e=>{let a="jobHistorySupplier"===e.name&&p;return(0,t.jsx)(l.e,{name:`modules.${e.name}`,control:o,render:n=>{let{value:r,onChange:o}=n;return(0,t.jsx)(c.f,{disabled:a,sx:{alignItems:"center",m:0,"& .MuiFormControlLabel-label":{lineHeight:1.25}},control:(0,t.jsx)(u.f,{color:"secondary",checked:!!r,disabled:a,onChange:e=>o(e.target.checked),sx:{p:"9px"}}),label:e.label})}},e.name)})})]})}],56271);let f=["finances","quotes","jobReports","ppmSchedules","jobHistoryAll","jobHistorySupplier"];e.s(["f",0,(e,t)=>{if(!t.length)return;let a=e??{};return Object.fromEntries(f.map(e=>[e,t.includes(e)&&!0===a[e]]))}],403901);var h=e.i(426778);let p="This account must keep at least one contact user. Set another user as contact first, or add a new contact user.",x=(0,h.t)().shape({id:(0,h.H)().nullable().optional(),accountId:(0,h.H)().nullable().optional(),nameFirst:(0,h.x)().required("Enter a first name"),nameLast:(0,h.x)().required("Enter a last name"),email:(0,h.x)().required("Enter an email address").email("Enter a valid email address"),phone:(0,h.x)().required("Enter a mobile number"),status:(0,h.x)().when("$showStatus",(e,t)=>{let[a]=e;return a?t.oneOf(["active","inactive"],"Choose a status").required("Choose a status"):t}),invoiceThreshold:(0,h.H)().nullable().transform(e=>isNaN(e)?null:e),quoteThreshold:(0,h.H)().nullable().transform(e=>isNaN(e)?null:e),role:(0,h.t)().nullable().shape({label:(0,h.x)(),value:(0,h.x)().when(["$hasRole","$hasOneOwner","accountId"],(e,t)=>{let[a,n,r]=e;return a?n?t.oneOf(["owner"],`Each account must have a designated owner.
            If you would like to change the account type on this user,
            please create another user account and designate this new account as an owner.`).required("Role is required"):r&&"number"==typeof r&&r>0?t.required("Role is required"):t.nullable():t.nullable()})}).when(["$hasRole","accountId"],(e,t)=>{let[a,n]=e;return a&&n&&"number"==typeof n&&n>0?t.required("Role is required"):t.nullable()}),userId:(0,h.H)().nullable().optional(),accountUserId:(0,h.H)().nullable().optional(),position:(0,h.x)().nullable().transform(e=>""===e?null:e).when("accountId",{is:e=>!!e,then:()=>(0,h.x)().nullable(),otherwise:()=>(0,h.x)().nullable()}),isContact:(0,h.x)().when("accountId",{is:e=>!!e,then:()=>(0,h.x)().when(["$isCustomerAccount","$mustKeepContactUser","$contactRulesStillLoading"],(e,t)=>{let[a,n,r]=e;return r?t.test("contact-rules-loading","Contact rules are still loading. Try again in a moment.",()=>!1):a&&n?t.oneOf(["yes"],p).required(p):t.oneOf(["yes","no"],"Choose whether this is a contact user").required("Choose whether this is a contact user")}),otherwise:()=>(0,h.x)().nullable().optional()}),location:(0,h.k)().of((0,h.H)().integer().required()).when(["$hasLocation","$adminImplicitLocations"],(e,t)=>{let[a,n]=e;return!a||n?t.nullable().optional():t.required("Choose the locations this user can see")})});e.s(["f",0,x],546788);var g=e.i(159080);let b=g.f`
  query FindOwnersByAccount($accountId: Int, $userId: Int) {
    accountUsers: Account_User(
      where: { role: { _eq: "owner" }, accountId: { _eq: $accountId }, userId: { _neq: $userId } }
    ) {
      id
      role
    }
  }
`,y=g.f`
  query FindOtherContactsByAccount($accountId: Int, $excludeUserId: Int!) {
    accountUsers: Account_User(
      where: {
        isContact: { _eq: true }
        accountId: { _eq: $accountId }
        userId: { _neq: $excludeUserId }
      }
      order_by: { id: asc }
      limit: 1
    ) {
      id
    }
  }
`;e.s(["a",0,y,"R",0,b],498813);var v=e.i(948574);e.s(["G",0,(e,t)=>"customer"!==e&&"supplier"!==e||t([...v.x,...v.H,...v.z,...v.Q]),"u",0,e=>{let{accountType:t,role:a,hasRole:n}=e;return n(["admin_owner","customer_owner","supplier_owner"])?!["admin_owner","customer_owner","supplier_owner"].includes(`${t}_${a}`):n(["customer_manager","supplier_manager"])?["admin_user","customer_user","supplier_user"].includes(`${t}_${a}`):!!n(["admin_manager"])&&["admin_user","customer_user","supplier_user","customer_manager","supplier_manager"].includes(`${t}_${a}`)}],219281)},510447,e=>{"use strict";var t=e.i(191788),a=e.i(185242);let n=[],r={},o={},s=e=>e.length?[...new Set(e)].sort((e,t)=>e-t).join(","):null;e.s(["f",0,function(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:n,l=(0,t.useMemo)(()=>s(e),[e]),c=(0,t.useMemo)(()=>s(i),[i]),u=(0,t.useMemo)(()=>({ids:l,accountIds:c}),[l,c]),{data:d,refetch:m}=(0,a.f)("/user/actions",{queryKey:`user-actions-${l??""}-${c??""}`,params:u,skip:!l&&!c}),f=d?.users??r,h=d?.accounts??o,p=(0,t.useCallback)(e=>f[e]?.editDetails,[f]),x=(0,t.useCallback)(e=>f[e]?.editEmail,[f]),g=(0,t.useCallback)((e,t)=>null!=t?f[e]?.editLinkStatus?.[t]:f[e]?.editStatus,[f]),b=(0,t.useCallback)(e=>p(e)?.allowed===!0,[p]);return{detailsOf:p,emailOf:x,statusOf:g,mayEditDetails:b,mayEditLink:(0,t.useCallback)((e,t)=>null!=t&&f[e]?.editLink[t]?.allowed===!0,[f]),mayAddUser:(0,t.useCallback)((e,t)=>{let a=h[e]?.addUser;return!!a&&(t?a[t]?.allowed===!0:Object.values(a).some(e=>{let{allowed:t}=e;return t}))},[h]),refetch:m}}])},884288,e=>{"use strict";var t=e.i(191788),a=e.i(511667),n=e.i(21557),r=e.i(974261),o=e.i(220303);let s=e=>void 0===e?void 0:e||null,i=e=>({position:e.position,isContact:"yes"===e.isContact,modules:e.modules,locationIds:e.location??void 0}),l=e=>({nameFirst:e.nameFirst,nameLast:e.nameLast,email:e.email,phone:e.phone,invoiceThreshold:s(e.invoiceThreshold),quoteThreshold:s(e.quoteThreshold)});e.s(["f",0,function(){let{failurePrefix:e=""}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{show:s}=(0,n.f)(),c=t=>{s({content:`${e}${t instanceof o.Q&&t.status<500?t.message:"The user could not be saved"}`,severity:t instanceof o.Q&&403===t.status?"warning":"error"})},[u]=(0,a.f)("/user",{queryKey:"user-add",method:"POST",baseUrl:r.M,onError:c}),[d]=(0,a.f)("/user/:userId",{queryKey:"user-edit",method:"PUT",baseUrl:r.M,onError:c}),m=(0,t.useCallback)(async e=>!!await u({body:e}),[u]),f=(0,t.useCallback)(async(e,t)=>!!await d({pathParams:{userId:e},body:t}),[d]),h=(0,t.useCallback)(e=>e.id?f(e.id,{...l(e),status:e.accountUserId?void 0:e.status,...e.accountUserId&&{link:{...i(e),id:e.accountUserId,role:e.role?.value,status:e.status}}}):m({...l(e),...i(e),accountId:e.accountId,role:e.role?.value||"user",status:e.status||"active"}),[m,f]);return{addUser:m,editUser:f,saveUser:h}}],884288)},920475,(e,t,a)=>{"use strict";var n=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var r=n(e.r(421506)),o=e.r(391398);a.default=(0,r.default)((0,o.jsx)("circle",{cx:"12",cy:"12",r:"10"}),"Brightness1")},589200,e=>{"use strict";var t=e.i(668921);e.s(["f",()=>t.f])},658524,524057,255419,e=>{"use strict";var t=e.i(539117);e.s(["f",()=>t.f],658524);var a=e.i(231637);e.s(["f",()=>a.f],524057),e.s(["f",0,{disabled:!1}],255419)},373398,e=>{"use strict";var t=e.i(391398),a=e.i(738251),n=e.i(115871),r=e.i(191788),o=e.i(203828),s=e.i(362537),i=e.i(877341),l=e.i(432171),c=e.i(215843),u=e.i(920475),d=e.i(755548),m=e.i(800884),f=e.i(76381),h=e.i(917569),p=e.i(88152),x=e.i(813843),g=e.i(451221),b=e.i(891723),y=e.i(74633),v=e.i(239964),_=e.i(128662),C=e.i(396413),j=e.i(697871),I=e.i(686255),$=e.i(530568),w=e.i(511667),q=e.i(974261),A=e.i(594301),k=e.i(411331),L=e.i(21557),T=e.i(436703),U=e.i(60903),S=e.i(93198),N=e.i(422411),F=e.i(683125),P=e.i(280445),M=e.i(652148),W=e.i(587369),E=e.i(106997),B=e.i(637129);let R=e=>[{email:{_ilike:e}},{nameFirst:{_ilike:e}},{nameLast:{_ilike:e}},{fullName:{_ilike:e}}],H=e=>`form_data_${e}`,O=e=>"active"===e||"inactive"===e?e:"inactive";var G=e.i(201894);let V=d.f,D=e=>{let{initialFilters:a,filters:n,setFilters:r,open:o,onClose:s}=e,i=(0,W.f)("(max-width: 400px)"),[l,c]=(0,B.f)(H(a.filterType),a),u={q:l.q||"",status:l.status?{label:"active"===l.status?"Active":"Inactive",value:l.status}:null,accountType:((e,t)=>{if(!t)return null;let a=e.find(e=>String(e.value)===t);return a?{label:a.label,value:String(a.value)}:null})(G.h,l.accountType),isContact:l.isContact?{label:"yes"===l.isContact?"Yes":"No",value:l.isContact}:null},{control:d,handleSubmit:m,register:f,reset:h,errors:g}=(0,N.G)({defaultValues:u});return(0,t.jsx)(Y,{open:o,onClose:s,children:(0,t.jsx)(p.f,{sx:{minWidth:i?"300px":"400px",padding:"20px 40px"},children:(0,t.jsxs)("form",{onSubmit:m(e=>{let t={...n,q:e.q||"",status:e.status?.value||null,accountType:e.accountType?.value||null,isContact:e.isContact?.value||null};r(t),c(t),h(e),s()}),children:[(0,t.jsxs)(x.f,{spacing:4,children:[(0,t.jsx)(M.f,{fullWidth:!0,variant:"standard",color:"secondary",label:"Search...",name:"q",inputRef:f}),(0,t.jsx)(N.e,{name:"accountType",control:d,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(E.f,{color:"secondary",value:a,onChange:(e,t)=>n(t),options:G.h,textFieldProps:{label:"Select account type",variant:"standard",color:"secondary",error:g.accountType,helperText:g.accountType?.message}})}}),(0,t.jsx)(N.e,{name:"status",control:d,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(E.f,{color:"secondary",value:a,onChange:(e,t)=>n(t),options:G.P,textFieldProps:{label:"Select status",variant:"standard",color:"secondary"}})}}),(0,t.jsx)(N.e,{name:"isContact",control:d,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(E.f,{color:"secondary",value:a,onChange:(e,t)=>n(t),options:[{label:"Yes",value:"yes"},{label:"No",value:"no"}],textFieldProps:{label:"Contact user",variant:"standard",color:"secondary"}})}})]}),(0,t.jsxs)(x.f,{width:"100%",direction:"row",justifyContent:"flex-end",spacing:2,sx:{margin:"20px 0"},children:[(0,t.jsx)(V,{variant:"contained",color:"danger",onClick:()=>{r(a),h(u),s(),c(a)},children:"Cancel"}),(0,t.jsx)(V,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})]})})})},Y=(0,P.f)(F.f)(()=>({display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"}));var K=e.i(159080);let Q=K.f`
  query GetUsersV2(
    $where: User_bool_exp!
    $accountUsersNestedWhere: Account_User_bool_exp!
    $limit: Int
    $offset: Int
    $orderBy: User_order_by!
  ) {
    users: User(where: $where, limit: $limit, offset: $offset, order_by: [$orderBy]) {
      id
      nameFirst
      nameLast
      phone
      status
      email
      createdAt
      media: Media {
        id
        medium: Medium {
          id
          category
          filename
          meta
          type
        }
      }
      tenantBookings: TenantBookings(order_by: [{ id: desc }], limit: 1) {
        id
        status
      }
      accounts: Account_Users(where: $accountUsersNestedWhere, order_by: [{ id: asc }]) {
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
    meta: User_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`;var z=e.i(884288),J=e.i(510447),X=e.i(122965),Z=e.i(10945),ee=e.i(472552);let et={filterType:"users_table_v2",q:"",status:"active",accountType:null,isContact:null},ea={admin:"admins",customer:"customers",supplier:"suppliers"},en=e=>{let{initialFilters:a}=e,N=(0,g.f)(),F=(0,r.useMemo)(()=>({admin:{borderColor:N.palette.danger.main,color:N.palette.danger.main},customer:{borderColor:N.palette.secondary.main,color:N.palette.secondary.main},supplier:{borderColor:N.palette.success.main,color:N.palette.success.main},tenant:{borderColor:N.palette.info.main,color:N.palette.info.main}}),[N]),P=(0,k.f)(),M=(0,L.f)(),{user:W,hasRole:E}=(0,A.f)(),{saveUser:B}=(0,z.f)(),V=(0,S.r)(),{reference:Y,pagination:K,order:en}=(0,X.f)({initialSort:[{item:"createdAt",order:"desc"}]}),er=a??et,[eo]=(0,Z.f)({key:H(er.filterType),initialValue:er}),[es,ei]=(0,r.useState)(()=>({...er,...eo})),[el,ec]=(0,r.useState)(!1),[eu,ed]=(0,r.useState)(!1),{accountUsersNestedWhere:em,usersWhere:ef}=(0,r.useMemo)(()=>(e=>{let{accountType:t,isContact:a,status:n,q:r}=e,o={};t&&(o.Account={type:{_eq:t}}),a&&(o.isContact={_eq:"yes"===a});let s={...o},i={},l=(e=>{let t=e.trim();if(!t)return null;let a=t.split(/\s+/).filter(Boolean);return a.length<=1?{_or:R(`%${t}%`)}:{_and:a.map(e=>({_or:R(`%${e}%`)}))}})(r.trim());if(n)if("tenant"===t)i.TenantBookings={status:{_eq:n}};else if(t)s.status={_eq:n};else{let e=[{Account_Users:{...s,status:{_eq:n},Account:{...s.Account,type:{_neq:"tenant"}}}},{TenantBookings:{status:{_eq:n}},Account_Users:{...s,Account:{...s.Account,type:{_eq:"tenant"}}}}];return l?i._and=[{_or:e},l]:i._or=e,{accountUsersNestedWhere:o,usersWhere:i}}return Object.keys(s).length>0&&(i.Account_Users=s),l&&(i._and?i._and=[...i._and,l]:Object.keys(i).length>0?(i._and=[{...i},l],Object.keys(i).forEach(e=>{"_and"!==e&&delete i[e]})):Object.assign(i,l)),{accountUsersNestedWhere:o,usersWhere:i}})({accountType:es.accountType,isContact:es.isContact,status:es.status,q:es.q}),[es.accountType,es.isContact,es.q,es.status]),eh=(0,r.useMemo)(()=>({...K,orderBy:en?.[0]}),[K,en]),{data:{users:ep,meta:ex}={users:[],meta:{aggregate:{totalCount:0}}},loading:eg,refetch:eb}=(0,l.t)(Q,{variables:{where:ef,accountUsersNestedWhere:em,...eh}}),ey=(0,r.useCallback)(e=>e.map(e=>{let t=e.accounts.find(e=>null!=e.account&&(!es.accountType||e.account.type===es.accountType))||e.accounts.find(e=>null!=e.account);if(!t)return null;let a=t.account?.type||null;return{id:e.id,name:`${e.nameFirst} ${e.nameLast}`,nameFirst:e.nameFirst,accountId:t.account?.id||null,accountType:a,accountName:t.account?.name||null,email:e.email,phone:e.phone||"",role:t.role||"",status:(e=>{let{accountType:t,accountUserStatus:a,tenantBookingStatus:n}=e;return"tenant"===t?O(n):O(a)})({accountType:a,accountUserStatus:t.status,tenantBookingStatus:e.tenantBookings?.[0]?.status}),position:t.position||"N/A",isContact:!!t.isContact,createdAt:(0,s.default)(e.createdAt).format("YYYY-MM-DD"),media:e.media}}).filter(Boolean),[es.accountType]),ev=(0,r.useCallback)(e=>ey(e).map(e=>({name:e.name,accountType:e.accountType||"",accountName:"tenant"===e.accountType?"":e.accountName||"",email:e.email,phone:e.phone,role:e.role,position:e.position,contactUser:e.isContact?"Yes":"No",status:e.status,createdAt:e.createdAt})),[ey]),[e_]=(0,i.f)(Q,{fetchPolicy:"no-cache",onCompleted:e=>{let{users:t}=e;try{let e=ee.default.unparse(ev(t),{escapeFormulae:/^[=+@\t\r]/}),a="data:application/octet-stream,"+encodeURIComponent(e);(0,U.f)(a,"users.csv")}finally{ed(!1)}},onError:()=>{ed(!1),M.show({content:"Error while exporting users CSV",severity:"error"})}}),eC=(0,r.useMemo)(()=>ey(ep),[ey,ep]),ej=(0,r.useMemo)(()=>eC.map(e=>{let{id:t}=e;return t}),[eC]),eI=(0,r.useMemo)(()=>W?.accountId?[W.accountId]:[],[W?.accountId]),{mayEditLink:e$,mayAddUser:ew,refetch:eq}=(0,J.f)(ej,eI),eA=(0,r.useCallback)(async e=>{await B(e)&&(P.close(),eb(),eq())},[P,eb,eq,B]),[ek]=(0,w.f)("/tenant-booking",{queryKey:"tenant-booking-of-user",baseUrl:q.M,onError:()=>{M.show({content:"Failed to load tenant details",severity:"error"})}}),eL=(0,r.useCallback)(async e=>{let a=await ek({params:{userId:e,limit:1,orderBy:"id",orderDir:"desc"}});if(!a)return;let[n]=a.bookings;n?P.show({title:"Edit tenant",content:(0,t.jsx)(I.f,{defaultValues:(0,$.f)(n,n.locationId),refetch:eb,offCanvas:P})}):M.show({content:"Tenant booking not found",severity:"error"})},[ek,P,eb,M]),eT=(0,r.useCallback)(e=>{let{row:a,accountId:n,accountType:r}=e,o=r||a?.accountType||es.accountType||"customer",s=n??a?.accountId??null;a&&"tenant"===o?eL(a.id):P.show({content:(0,t.jsx)(j.f,{userId:a?.id??null,accountId:s,accountType:o,submit:eA}),title:a?"Edit user":"admin"===o?"Add user":"Create user",xs3:"100vw",sm:"100vw",sm2:"80vw",sm3:"70vw",md2:"60vw",lg:"60vw",lg2:"50vw"})},[eL,es.accountType,P,eA]),eU=(0,r.useCallback)(e=>{(e?.stopPropagation(),W?.accountId)?eT({accountId:W.accountId,accountType:"admin"}):M.show({content:"Current admin account is not available",severity:"error"})},[eT,M,W?.accountId]),eS=(0,r.useCallback)(e=>{e.stopPropagation(),ed(!0);let t=ex?.aggregate?.totalCount;e_({variables:{where:ef,accountUsersNestedWhere:em,..."number"==typeof t?{limit:t}:{},offset:0,orderBy:en?.[0]||{createdAt:"desc"}}})},[em,e_,ex?.aggregate?.totalCount,en,ef]),eN=e=>[..."tenant"===e.accountType||e$(e.id,e.accountId)?[{context:"secondary",icon:"edit",onClick:t=>{t.stopPropagation(),eT({row:e})},tooltip:"Edit"}]:[],{context:"secondary",icon:"avatar",onClick:a=>{a.stopPropagation(),P.show({content:(0,t.jsx)(C.f,{category:"avatar",entity:"User",entityId:e.id,type:"image",refetch:eb}),submit:!1,title:"Upload avatar"})},tooltip:"Avatar"}],eF=[{headerName:"",field:"avatar",maxWidth:60,sortable:!1,renderCell:e=>{let{row:a}=e;return(0,t.jsx)(c.f,{file:(0,T.f)(a.media),sx:{marginLeft:"15px",width:"24px",height:"24px"}})}},{flex:1,headerName:"Name",field:"nameFirst",minWidth:160,renderCell:e=>{let{row:t}=e;return t.name}},{flex:1,headerName:"Account type",field:"accountType",minWidth:150,sortable:!1,renderCell:e=>{let{row:a}=e;if(!a.accountType)return null;let n=a.accountType.toLowerCase(),r=F[n];return r?(0,t.jsx)(m.f,{variant:"outlined",label:`${n.charAt(0).toUpperCase()}${n.slice(1)}`,sx:{borderColor:r.borderColor,color:r.color,backgroundColor:"transparent"}}):null}},{flex:1,headerName:"Account name",field:"accountName",minWidth:170,sortable:!1,renderCell:e=>{let{row:a}=e,n=a.accountType?.toLowerCase()||"",r=ea[n],o=r&&a.accountId?`/dashboard/${r}/view?id=${a.accountId}`:"";return"tenant"!==n&&a.accountName?o?(0,t.jsx)(h.f,{color:"secondary",href:o,onClick:e=>e.stopPropagation(),underline:"hover",children:a.accountName}):a.accountName:""}},{flex:1,headerName:"Email address",field:"email",minWidth:220},{flex:1,headerName:"Contact user",field:"isContact",sortable:!1,renderCell:e=>{let{row:a}=e;return a.isContact?(0,t.jsx)(x.f,{direction:"row",width:"100%",alignItems:"center",justifyContent:"flex-start",children:(0,t.jsx)(u.default,{color:"error"})}):null}},{flex:1,headerName:"Phone",field:"phone",minWidth:120,sortable:!1},{flex:1,headerName:"Position",field:"position",minWidth:120,sortable:!1},{flex:1,headerName:"Role",field:"role",minWidth:120,sortable:!1,renderCell:e=>{let{row:t}=e;return t.role?`${t.role.charAt(0).toUpperCase()}${t.role.slice(1)}`:"-"}},{flex:1,headerName:"Status",field:"status",minWidth:120,sortable:!1,renderCell:e=>{let{row:a}=e,n="active"===a.status||"inactive"===a.status?a.status:"inactive";return(0,t.jsx)(m.f,{label:`${n.charAt(0).toUpperCase()}${n.slice(1)}`,color:G.d[n]})}},{flex:1,headerName:"Date added",field:"createdAt",minWidth:130},...E(["admin","customer","supplier"])?[{headerName:"Actions",field:"actions",minWidth:100,sortable:!1,renderCell:e=>{let{row:a}=e;return(0,t.jsx)(v.f,{actionsData:eN,row:a})}}]:[]],eP=!!W?.accountId&&ew(W.accountId);return(0,t.jsxs)(x.f,{spacing:2,sx:{width:"100%",height:"100%",minHeight:0},children:[el&&(0,t.jsx)(D,{initialFilters:er,filters:es,setFilters:ei,open:el,onClose:()=>ec(!1)}),(0,t.jsxs)(x.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(d.f,{variant:"contained",startIcon:(0,t.jsx)(b.default,{}),onClick:()=>ec(!0),children:"Filters"}),(0,t.jsxs)(x.f,{direction:"row",spacing:2,children:[eP&&(0,t.jsx)(d.f,{variant:"contained",color:"secondary",onClick:eU,children:"Add new admin user"}),!V&&(0,t.jsx)(d.f,{startIcon:!eu&&(0,t.jsx)("img",{src:"/static/icons/csv.svg"}),disabled:eu,variant:"contained",color:"success",onClick:eS,children:eu?(0,t.jsx)(f.f,{size:20,color:"secondary"}):"Export"})]})]}),(0,t.jsxs)(p.f,{sx:{p:"16px 0px",height:"calc(100% - 52px)",minHeight:0},children:[(0,t.jsx)(n.f,{ml:2,variant:"h5",sx:{fontWeight:600,marginBottom:"15px"},children:"Users"}),(eC?.length||eg)&&(0,t.jsx)(y.s,{...Y,loading:eg,columns:eF,rows:eC,totalCount:ex.aggregate.totalCount,autoHeight:!1,onRowClick:e=>{o.default.push(`/dashboard/users/view?id=${e.row.id}`)},containerHeight:"calc(100% - 52px)"}),!eC?.length&&!eg&&(0,t.jsx)(_.f,{imageSrc:"/static/icons/no_locations_found.svg",title:"No users",subtitleFirstLine:"No users found for selected filters.",subtitleSecondLine:"Adjust filters or create a new user.",buttonText:eP?"Add new admin user":void 0,onAction:eP?eU:void 0})]})]})},er={filterType:"users_table_v2",q:"",status:"active",accountType:null,isContact:null},eo=()=>(0,t.jsxs)(a.f,{sx:{p:3,height:"100%",minHeight:0,display:"flex",flexDirection:"column",overflow:"hidden",marginLeft:{xs:0,sm:"var(--system-settings-sidebar-width, 258px)"},transition:"margin-left 0.5s ease"},children:[(0,t.jsxs)(a.f,{sx:{mb:3,pb:2,borderBottom:"1px solid",borderColor:"divider"},children:[(0,t.jsx)(n.f,{variant:"h4",color:"text.primary",sx:{fontWeight:600,mb:1},children:"Users"}),(0,t.jsx)(n.f,{variant:"body2",color:"text.secondary",children:"Manage all users across customers, suppliers, and admin company."})]}),(0,t.jsx)(a.f,{sx:{flex:1,minHeight:0},children:(0,t.jsx)(en,{initialFilters:er})})]});var es=e.i(293965);let ei=()=>(0,t.jsx)(eo,{});ei.getLayout=function(e){return(0,t.jsx)(es.f,{children:e})},e.s(["default",0,ei],373398)}]);