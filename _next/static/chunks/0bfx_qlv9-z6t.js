(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,938504,e=>{"use strict";let t=e=>String(e).padStart(2,"0");e.s(["f",0,function(e){let a=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=new Date(e),o=`${r.getFullYear()}-${t(r.getMonth()+1)}-${t(r.getDate())}`;return a?`${o} ${t(r.getHours())}:${t(r.getMinutes())}`:o}])},894842,e=>{"use strict";e.s(["f",0,e=>e&&!e.allowed?e.reason:void 0])},239964,e=>{"use strict";var t=e.i(391398),a=e.i(191788),r=e.i(691567),o=e.i(773831),n=e.i(33670),s=e.i(901004),i=e.i(509790),l=e.i(692113),c=e.i(137995),d=e.i(817581),u=e.i(420),m=e.i(870307),f=e.i(407329),h=e.i(390536),p=e.i(978319),g=e.i(376733),x=e.i(13558),b=e.i(562673),v=e.i(339909),_=e.i(89029),j=e.i(129503),I=e.i(213419),y=e.i(12028),$=e.i(813843),q=e.i(115871);let C={add:(0,t.jsx)(d.default,{}),archive:(0,t.jsx)(l.default,{}),avatar:(0,t.jsx)(y.default,{}),check:(0,t.jsx)(u.default,{}),clock:(0,t.jsx)(m.default,{}),delete:(0,t.jsx)(p.default,{}),description:(0,t.jsx)(f.default,{}),download:(0,t.jsx)(h.default,{}),info:(0,t.jsx)(x.default,{}),edit:(0,t.jsx)(g.default,{}),location:(0,t.jsx)(_.default,{}),unarchive:(0,t.jsx)(c.default,{}),uploadFile:(0,t.jsx)(b.default,{}),receipt:(0,t.jsx)(v.default,{}),visibility:(0,t.jsx)(I.default,{})},w={default:(0,t.jsx)(i.default,{}),defaultHoriz:(0,t.jsx)(j.default,{}),description:(0,t.jsx)(f.default,{})},A=()=>[{disabled:!1,onClick:()=>{},icon:"edit",tooltip:"Edit"}],L=e=>{let{actionsData:r=A,icon:i="default",row:l,disabled:c=!1}=e,[d,u]=(0,a.useState)(null),m=()=>{u(null)};return(0,t.jsxs)("div",{children:[(0,t.jsx)(o.f,{sx:{":hover":{backgroundColor:"#DDDDDD"}},disabled:c,"aria-controls":"simple-menu","aria-haspopup":"true",onClick:e=>{e.stopPropagation(),u(e.currentTarget)},children:w[i]}),(0,t.jsx)(n.f,{id:"simple-menu",anchorEl:d,keepMounted:!0,open:!!d,onClose:m,onClick:e=>e.stopPropagation(),slotProps:{paper:{sx:{borderRadius:2,margin:"0 !important",padding:"0 !important"}}},children:r(l).map((e,a)=>(0,t.jsx)(s.f,{disabled:e.disabled,onClick:t=>{e.onClick(t),m()},sx:{pl:3,pr:4},children:(0,t.jsxs)($.f,{direction:"row",alignItems:"center",spacing:2,children:[C?.[e.icon]||null,(0,t.jsx)(q.f,{children:e.tooltip})]})},a))})]})};L.propTypes={actionsData:r.default.func,icon:r.default.oneOf(["default","description"]),row:r.default.any.isRequired,disabled:r.default.bool},e.s(["f",0,L])},588964,e=>{"use strict";var t=e.i(391398),a=e.i(691567),r=e.i(668921),o=e.i(152078),n=e.i(471973),s=e.i(606255),i=e.i(984636),l=e.i(530252),c=e.i(813843),d=e.i(115871),u=e.i(544005);let m={options:[],error:!1,helperText:"",stackProps:{},formControlProps:{},labelLeft:!1},f=e=>{let a=(0,u.f)(e,m),{label:f,options:p,error:g,helperText:x,stackProps:b={},formControlProps:v={},labelLeft:_}=a,j=e=>{let{children:a}=e;return(0,t.jsx)(t.Fragment,{children:a})};return(0,t.jsxs)(r.f,{sx:{m:3},error:g,variant:"standard",...v,children:[(0,t.jsxs)(c.f,{..._&&h,children:[f&&(0,t.jsx)(s.f,{id:"radio-group",color:"secondary",children:f}),(0,t.jsx)(i.f,{...a,"aria-labelledby":"radio-group",children:(0,t.jsx)(c.f,{...b,children:p.map(e=>{let{value:a,label:r,icon:n,ParentComponent:s=j}=e;return(0,t.jsx)(s,{children:(0,t.jsx)(o.f,{value:a,control:(0,t.jsx)(l.f,{color:"secondary"}),label:(0,t.jsxs)(c.f,{direction:"row",alignItems:"center",spacing:1,children:[n,(0,t.jsx)(d.f,{children:r})]})})})})})})]}),(0,t.jsx)(n.f,{children:x})]})};f.propTypes={label:a.default.string,options:a.default.arrayOf(a.default.shape({label:a.default.string.isRequired,value:a.default.any.isRequired,ParentComponent:a.default.elementType})),error:a.default.bool,helperText:a.default.string,stackProps:a.default.object,formControlProps:a.default.object,labelLeft:a.default.bool};let h={direction:"row",alignItems:"center",flexWrap:"wrap",spacing:1};e.s(["f",0,f])},39059,e=>{"use strict";var t=e.i(159080);let a=t.f`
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
`,r=t.f`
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
`,o=t.f`
  fragment UserFields on User {
    id
    email
    nameFirst
    nameLast
    fullName
    phone
    status
  }
`,n=t.f`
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
`;e.s(["u",0,c,"q",0,n,"_",0,i,"x",0,r,"k",0,a,"f",0,s,"l",0,l,"V",0,o])},207646,e=>{"use strict";e.s(["f",0,[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]])},292802,e=>{"use strict";e.s(["f",0,[{label:"Owner",value:"owner"},{label:"Manager",value:"manager"},{label:"User",value:"user"}]])},697871,e=>{"use strict";var t=e.i(391398),a=e.i(191788),r=e.i(432171),o=e.i(422411),n=e.i(424894),s=e.i(738251),i=e.i(799083),l=e.i(76381),c=e.i(813843),d=e.i(652148),u=e.i(115871),m=e.i(56271),f=e.i(577372),h=e.i(403901),p=e.i(588964),g=e.i(546788),x=e.i(594301),b=e.i(21557),v=e.i(510447),_=e.i(894842),j=e.i(494575),I=e.i(498813),y=e.i(39059),$=e.i(219281),q=e.i(824451),C=e.i(292802),w=e.i(74633);e.i(167241);var A=e.i(256829),L=e.i(164056),k=e.i(658524),U=e.i(159974),T=e.i(589200),S=e.i(524057),M=e.i(207646),P=e.i(255419);let F=e=>{let{showStatus:a=!1,emailDisabled:r=!1,emailRefusal:n}=e,{control:s,formState:{errors:i}}=(0,o.M)();return(0,t.jsxs)(c.f,{width:"100%",gap:1,children:[(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(o.e,{name:"nameFirst",control:s,defaultValue:"",render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(L.f,{variant:"standard",color:"secondary",label:"First name",value:a,onChange:r,error:!!i?.nameFirst,fullWidth:!0})}}),(0,t.jsx)(o.e,{name:"nameLast",control:s,defaultValue:"",render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(L.f,{variant:"standard",color:"secondary",label:"Last name",value:a,onChange:r,error:!!i?.nameLast,fullWidth:!0})}})]}),(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(o.e,{name:"email",control:s,defaultValue:"",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)(L.f,{variant:"standard",color:"secondary",label:"Email",type:"email",value:a,onChange:o,disabled:r,error:!!i?.email,helperText:n,FormHelperTextProps:P.f,fullWidth:!0})}}),(0,t.jsx)(o.e,{name:"phone",control:s,defaultValue:"",render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(L.f,{variant:"standard",color:"secondary",label:"Mobile",value:a,onChange:r,error:!!i?.phone,fullWidth:!0})}})]}),a&&(0,t.jsx)(o.e,{name:"status",control:s,defaultValue:"active",render:e=>{let{value:a,onChange:r}=e;return(0,t.jsxs)(T.f,{variant:"standard",color:"secondary",fullWidth:!0,children:[(0,t.jsx)(S.f,{children:"Status"}),(0,t.jsx)(k.f,{value:a,onChange:r,error:!!i?.status,children:M.f.map(e=>(0,t.jsx)(U.f,{value:e.value,children:e.label},e.value))})]})}}),(0,t.jsx)(o.e,{name:"userId",control:s,defaultValue:null,render:e=>(0,t.jsx)("input",{type:"hidden",...e})})]})};var R=e.i(122965),H=e.i(159080);let O=H.f`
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
`,E=H.f`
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
`,G=H.f`
  query GetAdminAccountAllLocationIds($accountId: Int!) {
    location: Location(
      where: { Account_Locations: { Account: { Admins: { adminId: { _eq: $accountId } } } } }
      limit: 10000
    ) {
      id
    }
  }
`,N=H.f`
  query GetAccountUserRestrictedLocations($accountUserId: Int!) {
    restrictedLocations: Location_Account_User(where: { accountUserId: { _eq: $accountUserId } }) {
      id
      locationId
    }
  }
`,B=["customer_user","admin_user"],W=[{label:"Yes",value:"yes"},{label:"No",value:"no"}],D=[],V=[],z=e=>Object.values(e).flatMap(e=>{if(!e||"object"!=typeof e)return[];if("type"in e){let{message:t}=e;return t?[t]:[]}return z(e)}),K={title:{fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"},locationError:{border:0,borderColor:j.f.COLOUR.danger,borderLeftWidth:"0.25rem",borderStyle:"solid",borderRadius:"0.25rem",m:0,pl:1},radioGroup:{direction:"row",spacing:0,m:0},radioGroupError:{borderLeft:"3px solid #d32f2f",direction:"row",spacing:0,m:0,pl:1}};e.s(["f",0,e=>{let{userId:j,accountId:L,accountType:k,submit:U}=e,{hasRole:T,user:S}=(0,x.f)(),M=(0,b.f)(),P=(0,a.useMemo)(()=>j?[j]:D,[j]),H=(0,a.useMemo)(()=>!j&&L?[Number(L)]:V,[j,L]),{emailOf:Q,statusOf:J,mayAddUser:Y}=(0,v.f)(P,H),X=j?Q(j):void 0,{reference:Z,pagination:ee}=(0,R.f)(),et=T(["admin_owner","admin_manager"]),ea=!(T("admin_user")&&"admin"===k),er=j?J(j,L?Number(L):null)?.allowed===!0:!!L&&Y(Number(L)),[eo,en]=(0,a.useState)(!0),[es,ei]=(0,a.useState)(""),[el,ec]=(0,a.useState)(!1),[ed,eu]=(0,a.useState)(!1),[em,ef]=(0,a.useState)(""),[eh,ep]=(0,a.useState)(null),[eg,ex]=(0,a.useState)(!1),eb=(0,a.useRef)(!1),ev=[...C.f];switch(k){case"supplier":ev.push({label:"Operative",value:"contractor"});break;case"admin":ev.push({label:"Helpdesk",value:"helpdesk"})}let e_=!L||"customer"!==k,{data:ej,loading:eI}=(0,r.t)(I.a,{skip:e_,variables:{accountId:L,excludeUserId:j??-1}}),ey="customer"===k&&!!L&&!e_&&!eI&&!((ej?.accountUsers?.length??0)>0),e$="customer"===k&&!!L,eq=(0,o.G)({defaultValues:{id:j,accountId:L,position:null,role:null,isContact:void 0,location:void 0},resolver:(0,n.yupResolver)(g.f),context:{hasRole:(0,$.G)(k,T)&&!!L,showStatus:er,hasLocation:!B.includes(S.role)&&B.includes(es),adminImplicitLocations:"admin"===k&&"admin_user"===es&&!j&&!eg,hasOneOwner:eo,isCustomerAccount:e$,mustKeepContactUser:ey,contactRulesStillLoading:e$&&eI}}),{control:eC,errors:ew,handleSubmit:eA,watch:eL,reset:ek,setValue:eU}=eq,eT=eL("role"),eS=eL("location");(0,a.useEffect)(()=>{eT?.value&&ei(`${k}_${eT?.value}`)},[k,eT?.value]);let{data:{user:eM}={user:null},loading:eP}=(0,r.t)(O,{skip:!j,variables:{userId:j,accountId:L,includeAccount:!!L},onCompleted:e=>{let{user:t}=e;if(!t)return;let a=t.accounts?.find(e=>{let{account:t}=e;return t.id===Number(L)}),r={id:t.id,accountId:a?.account.id||L||null,nameFirst:t.nameFirst||"",nameLast:t.nameLast||"",email:t.email||"",phone:t.phone||"",invoiceThreshold:t.invoiceThreshold,quoteThreshold:t.quoteThreshold,position:null,isContact:"",status:t.status||"active",meta:t.meta,...a?{accountUserId:a.id,accountId:a.account.id,role:ev?.find?.(e=>e?.value===a?.role),position:a.position||null,isContact:!0===a.isContact?"yes":"no",status:a.status||"active",location:"admin"===k&&"user"===a.role?void 0:a.userLocations.map(e=>e.accountLocationId),modules:a.modules}:{}};ec(!0),ek(r),ei(`${k}_${r.role?.value||""}`),ep(r.accountUserId||null)}});(0,r.t)(I.R,{skip:!L,variables:{accountId:L,userId:j},onCompleted:e=>{let{accountUsers:t}=e;en(!(t.length>0))}});let eF="admin_user"===es,eR=null!=f.f[es]&&j!==S.id&&ea,{data:eH}=(0,r.t)(G,{skip:!eF||null==L,variables:{accountId:L}}),eO=(0,a.useMemo)(()=>eH?.location?.map(e=>e.id)??[],[eH]),{data:{restrictedLocations:eE=[]}={restrictedLocations:[]},loading:eG}=(0,r.t)(N,{skip:!eF||!eh,variables:{accountUserId:eh}});(0,a.useEffect)(()=>{eF?!eh||eG||ed||(eU("location",eE.map(e=>e.locationId)),eu(!0)):eu(!1)},[eh,ed,eF,eE,eG,eU]),(0,a.useEffect)(()=>{!eb.current||eF||j||(eU("location",void 0),ex(!1)),eb.current=eF},[eF,eU,j]);let{data:{location:eN,meta:eB}={location:[],meta:{aggregate:{totalCount:0}}},loading:eW}=(0,r.t)(y.u,{skip:eF||!L,variables:{accountId:L,...ee}}),{data:{location:eD,meta:eV}={location:[],meta:{aggregate:{totalCount:0}}},loading:ez}=(0,r.t)(E,{skip:!eF||!L,variables:{accountId:L,q:""!==em?`%${em}%`:null,...ee}}),eK=eF?eD:eN,eQ=eF?eV:eB,eJ=eF?ez:eW,eY="admin"===k&&eF&&!j&&!eg,eX=(0,a.useCallback)(e=>t=>{eF&&ex(!0),t.target.checked?eU("location",[...new Set([...eS??[],e])]):eU("location",(eS??[]).filter(t=>t!==e))},[eF,eS,eU]),eZ=(0,a.useMemo)(()=>[{sortable:!1,minWidth:10,field:"id",headerName:"",renderHeader:()=>{if(!eF||0===eO.length)return null;let e=Array.isArray(eS)?eS:[],a=eO.length>0&&eO.every(t=>e.includes(t)),r=e.length>0;return eY?(0,t.jsx)(i.f,{color:"secondary",checked:!1,indeterminate:!1,onChange:e=>{e.target.checked&&(ex(!0),eU("location",[...eO]))},inputProps:{"aria-label":"Select all locations"}}):(0,t.jsx)(i.f,{color:"secondary",checked:a,indeterminate:r&&!a,onChange:e=>{ex(!0),e.target.checked?eU("location",[...eO]):eU("location",[])},inputProps:{"aria-label":"Select all locations"}})},renderCell:e=>{let{row:a}=e;return a.id?(0,t.jsx)(i.f,{color:"secondary",checked:!eY&&!!eS?.includes(a.id),onChange:eX(a.id)}):null}},{sortable:!1,flex:1,field:"name",headerName:"Name"},{sortable:!1,flex:1,field:"address",headerName:"Address",renderCell:e=>{let{row:a}=e;return a.address?(0,t.jsxs)(c.f,{children:[(0,t.jsx)(u.f,{children:a.address.addressLine1}),(0,t.jsx)(u.f,{children:a.address.postCode})]}):(0,t.jsx)(u.f,{children:"Please add"})}},...eF?[{sortable:!1,flex:1,field:"customer",headerName:"Customer",renderCell:e=>{let{row:a}=e;return a.customerId&&a.customer?(0,t.jsx)(A.f,{color:"secondary",href:`/dashboard/customers/view?id=${a.customerId}`,onClick:e=>e.stopPropagation(),children:a.customer}):null}}]:[]],[eO,eY,eF,eS,eX,ex,eU]),e0=(0,a.useMemo)(()=>(eK??[]).map(e=>({id:eF?e.id:e.accountLocations?.[0]?.id,name:e.name,customer:e.customer?.name,customerId:e.customer?.id,address:e.addresses?.[0]?.address})),[eF,eK]);if(eP)return(0,t.jsx)(c.f,{sx:{width:"100%",alignItems:"center"},children:(0,t.jsx)(l.f,{color:"secondary"})});let e1={id:(0,$.G)(k,T)};return(0,t.jsx)(o.p,{...eq,children:(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:eA(e=>{let t="admin"===k&&eF&&!j&&!eg&&ea&&eO.length>0?{...e,location:[...eO]}:e,a=eR?(0,h.f)(e.modules,f.f[es]?.map(e=>e.name)??[]):void 0;U(a?{...t,modules:a}:t)},e=>{M.show({content:`The user was not saved: ${z(e).join("; ")}`,severity:"error"})}),children:[(0,t.jsx)(F,{showStatus:er,emailDisabled:!!j&&X?.allowed!==!0,emailRefusal:(0,_.f)(X)}),L&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.f,{paddingTop:1,children:[(0,$.G)(k,T)&&(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(o.e,{name:"role",control:eC,render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(q.f,{value:a,onChange:(e,t)=>r(t),label:"Role",options:ev,variant:"standard",color:"secondary",error:!!ew?.role,helperText:ew?.role?.message||ew?.role?.value?.message})}},el?"role-edit-mode":"role-create-mode")}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(o.e,{name:"position",control:eC,render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:a||"",onChange:e=>r(e.target.value||null),InputLabelProps:{shrink:!!a},label:"Position / Job title",variant:"standard",color:"secondary"})}})}),(0,$.u)({accountType:k,role:eT?.value,hasRole:T})&&eM?.id!==S.id&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(o.e,{name:"invoiceThreshold",control:eC,render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:a,onChange:r,InputLabelProps:{shrink:!!a},label:"Threshold limit / Invoice",variant:"standard",color:"secondary"})}})}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(o.e,{name:"quoteThreshold",control:eC,render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:a,onChange:r,InputLabelProps:{shrink:!!a},label:"Threshold limit / Quote",variant:"standard",color:"secondary"})}})})]}),(0,t.jsxs)(c.f,{marginBottom:1,paddingTop:1,children:[(0,t.jsx)(u.f,{sx:K.title,children:"Contact user"}),(0,t.jsx)(o.e,{name:"isContact",control:eC,render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(p.f,{formControlProps:{sx:{m:0}},stackProps:ew.isContact?K.radioGroupError:K.radioGroup,error:!!ew.isContact,value:a,onChange:r,options:W,labelLeft:!0,helperText:ew.isContact?.message})}},el?"contact-edit-mode":"contact-create-mode")]}),eR&&(0,t.jsx)(m.f,{role:es})]}),B.includes(es)&&j!==S.id&&ea&&(0,t.jsxs)(s.f,{sx:ew.location?K.locationError:{},children:[(0,t.jsx)(u.f,{sx:K.title,children:"Locations"}),eF&&et&&(0,t.jsx)(d.f,{fullWidth:!0,value:em,onChange:e=>{ef(e.target.value),Z.onTableStateChange(e=>({...e,currentPage:0}))},InputLabelProps:{shrink:!!em},label:"Search locations",variant:"standard",color:"secondary",sx:{mb:1}}),(0,t.jsx)(w.s,{...Z,columnVisibilityModel:e1,totalCount:eQ.aggregate.totalCount,columns:eZ,loading:eJ,rows:e0,autoHeight:!0}),(0,t.jsx)(o.e,{control:eC,name:"location",render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:r})}})]})]}),j&&(0,t.jsx)(o.e,{control:eC,name:"id",render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:r})}}),L&&(0,t.jsx)(o.e,{control:eC,name:"accountId",render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:r})}}),eh&&(0,t.jsx)(o.e,{control:eC,name:"accountUserId",render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:r})}})]})})}],697871)},56271,577372,403901,546788,498813,219281,e=>{"use strict";var t=e.i(391398),a=e.i(813843),r=e.i(115871);let o=[{label:"Job reports",name:"jobReports"},{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"}],n=[{label:"Job history (All)",name:"jobHistoryAll"},{label:"Job history (Supplier account)",name:"jobHistorySupplier"}],s={customer_user:o,admin_user:o,supplier_owner:n,supplier_manager:n,supplier_user:n,supplier_contractor:[{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"},...n]};e.s(["f",0,s],577372);var i=e.i(191788),l=e.i(422411),c=e.i(152078),d=e.i(799083),u=e.i(738251);let m={fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"};e.s(["f",0,e=>{let{role:o}=e,{control:n,watch:f,setValue:h}=(0,l.M)(),p=!!f("modules.jobHistoryAll"),g=(0,i.useMemo)(()=>s[o]||[],[o]);return(0,i.useEffect)(()=>{p&&h("modules.jobHistorySupplier",!1,{shouldDirty:!0})},[p,h]),(0,t.jsxs)(u.f,{children:[(0,t.jsx)(r.f,{sx:m,children:"Permissions"}),(0,t.jsx)(a.f,{direction:"row",flexWrap:"wrap",alignItems:"center",useFlexGap:!0,sx:{gap:1,rowGap:.5},children:g.map(e=>{let a="jobHistorySupplier"===e.name&&p;return(0,t.jsx)(l.e,{name:`modules.${e.name}`,control:n,render:r=>{let{value:o,onChange:n}=r;return(0,t.jsx)(c.f,{disabled:a,sx:{alignItems:"center",m:0,"& .MuiFormControlLabel-label":{lineHeight:1.25}},control:(0,t.jsx)(d.f,{color:"secondary",checked:!!o,disabled:a,onChange:e=>n(e.target.checked),sx:{p:"9px"}}),label:e.label})}},e.name)})})]})}],56271);let f=["finances","quotes","jobReports","ppmSchedules","jobHistoryAll","jobHistorySupplier"];e.s(["f",0,(e,t)=>{if(!t.length)return;let a=e??{};return Object.fromEntries(f.map(e=>[e,t.includes(e)&&!0===a[e]]))}],403901);var h=e.i(426778);let p="This account must keep at least one contact user. Set another user as contact first, or add a new contact user.",g=(0,h.t)().shape({id:(0,h.H)().nullable().optional(),accountId:(0,h.H)().nullable().optional(),nameFirst:(0,h.x)().required("Enter a first name"),nameLast:(0,h.x)().required("Enter a last name"),email:(0,h.x)().required("Enter an email address").email("Enter a valid email address"),phone:(0,h.x)().required("Enter a mobile number"),status:(0,h.x)().when("$showStatus",(e,t)=>{let[a]=e;return a?t.oneOf(["active","inactive"],"Choose a status").required("Choose a status"):t}),invoiceThreshold:(0,h.H)().nullable().transform(e=>isNaN(e)?null:e),quoteThreshold:(0,h.H)().nullable().transform(e=>isNaN(e)?null:e),role:(0,h.t)().nullable().shape({label:(0,h.x)(),value:(0,h.x)().when(["$hasRole","$hasOneOwner","accountId"],(e,t)=>{let[a,r,o]=e;return a?r?t.oneOf(["owner"],`Each account must have a designated owner.
            If you would like to change the account type on this user,
            please create another user account and designate this new account as an owner.`).required("Role is required"):o&&"number"==typeof o&&o>0?t.required("Role is required"):t.nullable():t.nullable()})}).when(["$hasRole","accountId"],(e,t)=>{let[a,r]=e;return a&&r&&"number"==typeof r&&r>0?t.required("Role is required"):t.nullable()}),userId:(0,h.H)().nullable().optional(),accountUserId:(0,h.H)().nullable().optional(),position:(0,h.x)().nullable().transform(e=>""===e?null:e).when("accountId",{is:e=>!!e,then:()=>(0,h.x)().nullable(),otherwise:()=>(0,h.x)().nullable()}),isContact:(0,h.x)().when("accountId",{is:e=>!!e,then:()=>(0,h.x)().when(["$isCustomerAccount","$mustKeepContactUser","$contactRulesStillLoading"],(e,t)=>{let[a,r,o]=e;return o?t.test("contact-rules-loading","Contact rules are still loading. Try again in a moment.",()=>!1):a&&r?t.oneOf(["yes"],p).required(p):t.oneOf(["yes","no"],"Choose whether this is a contact user").required("Choose whether this is a contact user")}),otherwise:()=>(0,h.x)().nullable().optional()}),location:(0,h.k)().of((0,h.H)().integer().required()).when(["$hasLocation","$adminImplicitLocations"],(e,t)=>{let[a,r]=e;return!a||r?t.nullable().optional():t.required("Choose the locations this user can see")})});e.s(["f",0,g],546788);var x=e.i(159080);let b=x.f`
  query FindOwnersByAccount($accountId: Int, $userId: Int) {
    accountUsers: Account_User(
      where: { role: { _eq: "owner" }, accountId: { _eq: $accountId }, userId: { _neq: $userId } }
    ) {
      id
      role
    }
  }
`,v=x.f`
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
`;e.s(["a",0,v,"R",0,b],498813);var _=e.i(948574);e.s(["G",0,(e,t)=>"customer"!==e&&"supplier"!==e||t([..._.x,..._.H,..._.z,..._.Q]),"u",0,e=>{let{accountType:t,role:a,hasRole:r}=e;return r(["admin_owner","customer_owner","supplier_owner"])?!["admin_owner","customer_owner","supplier_owner"].includes(`${t}_${a}`):r(["customer_manager","supplier_manager"])?["admin_user","customer_user","supplier_user"].includes(`${t}_${a}`):!!r(["admin_manager"])&&["admin_user","customer_user","supplier_user","customer_manager","supplier_manager"].includes(`${t}_${a}`)}],219281)},510447,e=>{"use strict";var t=e.i(191788),a=e.i(185242);let r=[],o={},n={},s=e=>e.length?[...new Set(e)].sort((e,t)=>e-t).join(","):null;e.s(["f",0,function(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:r,l=(0,t.useMemo)(()=>s(e),[e]),c=(0,t.useMemo)(()=>s(i),[i]),d=(0,t.useMemo)(()=>({ids:l,accountIds:c}),[l,c]),{data:u,refetch:m}=(0,a.f)("/user/actions",{queryKey:`user-actions-${l??""}-${c??""}`,params:d,skip:!l&&!c}),f=u?.users??o,h=u?.accounts??n,p=(0,t.useCallback)(e=>f[e]?.editDetails,[f]),g=(0,t.useCallback)(e=>f[e]?.editEmail,[f]),x=(0,t.useCallback)((e,t)=>null!=t?f[e]?.editLinkStatus?.[t]:f[e]?.editStatus,[f]),b=(0,t.useCallback)(e=>p(e)?.allowed===!0,[p]);return{detailsOf:p,emailOf:g,statusOf:x,mayEditDetails:b,mayEditLink:(0,t.useCallback)((e,t)=>null!=t&&f[e]?.editLink[t]?.allowed===!0,[f]),mayAddUser:(0,t.useCallback)((e,t)=>{let a=h[e]?.addUser;return!!a&&(t?a[t]?.allowed===!0:Object.values(a).some(e=>{let{allowed:t}=e;return t}))},[h]),refetch:m}}])},884288,e=>{"use strict";var t=e.i(191788),a=e.i(511667),r=e.i(21557),o=e.i(974261),n=e.i(220303);let s=e=>void 0===e?void 0:e||null,i=e=>({position:e.position,isContact:"yes"===e.isContact,modules:e.modules,locationIds:e.location??void 0}),l=e=>({nameFirst:e.nameFirst,nameLast:e.nameLast,email:e.email,phone:e.phone,invoiceThreshold:s(e.invoiceThreshold),quoteThreshold:s(e.quoteThreshold)});e.s(["f",0,function(){let{failurePrefix:e=""}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{show:s}=(0,r.f)(),c=t=>{s({content:`${e}${t instanceof n.Q&&t.status<500?t.message:"The user could not be saved"}`,severity:t instanceof n.Q&&403===t.status?"warning":"error"})},[d]=(0,a.f)("/user",{queryKey:"user-add",method:"POST",baseUrl:o.M,onError:c}),[u]=(0,a.f)("/user/:userId",{queryKey:"user-edit",method:"PUT",baseUrl:o.M,onError:c}),m=(0,t.useCallback)(async e=>!!await d({body:e}),[d]),f=(0,t.useCallback)(async(e,t)=>!!await u({pathParams:{userId:e},body:t}),[u]),h=(0,t.useCallback)(e=>e.id?f(e.id,{...l(e),status:e.accountUserId?void 0:e.status,...e.accountUserId&&{link:{...i(e),id:e.accountUserId,role:e.role?.value,status:e.status}}}):m({...l(e),...i(e),accountId:e.accountId,role:e.role?.value||"user",status:e.status||"active"}),[m,f]);return{addUser:m,editUser:f,saveUser:h}}],884288)},920475,(e,t,a)=>{"use strict";var r=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var o=r(e.r(421506)),n=e.r(391398);a.default=(0,o.default)((0,n.jsx)("circle",{cx:"12",cy:"12",r:"10"}),"Brightness1")},870307,(e,t,a)=>{"use strict";var r=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var o=r(e.r(421506)),n=e.r(391398);a.default=(0,o.default)([(0,n.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8"},"0"),(0,n.jsx)("path",{d:"M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"},"1")],"Schedule")},589200,e=>{"use strict";var t=e.i(668921);e.s(["f",()=>t.f])},658524,524057,255419,e=>{"use strict";var t=e.i(539117);e.s(["f",()=>t.f],658524);var a=e.i(231637);e.s(["f",()=>a.f],524057),e.s(["f",0,{disabled:!1}],255419)}]);