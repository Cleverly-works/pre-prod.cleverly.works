(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,443919,e=>{"use strict";var t=e.i(391398),r=e.i(191788),a=e.i(280445),n=e.i(222351),o=e.i(738251),s=e.i(115871),i=e.i(755548),l=e.i(813843),c=e.i(741850),d=e.i(376733),u=e.i(411331),m=e.i(377198);let h=["gmail.com","outlook.com","hotmail.com","yahoo.com","icloud.com","mail.com","protonmail.com","tutanota.com","live.com","msn.com","aol.com","zoho.com","fastmail.com"];e.i(167241);var f=e.i(256829),p=e.i(396413);let x=(0,a.f)("div")`
  background-color: #fff;
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  margin-bottom: 0.5rem;
  padding: 1rem 0;
`,g=(0,a.f)("div")`
  position: relative;
  display: inline-block;
  border-radius: ${e=>{let{logoUrl:t}=e;return t?"2px":"50%"}};
  overflow: hidden;

  .edit-text {
    width: 100%;
    text-align: center;
    border-radius: ${e=>{let{logoUrl:t}=e;return t?"0px 0px 2px 2px":"0"}};
  }

  &:hover .edit-text {
    opacity: 1;
  }

  & .MuiAvatar-root {
    overflow: hidden;
    border-radius: ${e=>{let{logoUrl:t}=e;return t?"2px":"50%"}};
    ${e=>{let{logoUrl:t}=e;return t?"height: 55px; width: auto; min-width: 55px;":"height: 55px; width: 55px;"}}
  }
`,b=(0,a.f)("div")`
  position: absolute;
  left: 50%;
  bottom: 0px;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  padding: 2px 10px;
  font-size: 12px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s;
`;e.s(["f",0,e=>{let{avatar:a,editable:v=!0,avatarEditable:y=v,entity:_,entityName:j,linkTitleTo:I,relatedParties:$,onEdit:w,refetch:C}=e,q=(0,u.f)(),[A,L]=(0,r.useState)(null),[k,S]=(0,r.useState)(!1),U=(e=>{if(!e)return null;let t=null;t=e.includes("@")?(e=>{if(!e||!e.includes("@"))return null;try{let t=e.split("@")[1]?.toLowerCase();if(t&&!h.includes(t))return t;return null}catch(e){return null}})(e):(e=>{if(!e)return null;try{let t=e.replace(/^https?:\/\//,""),r=(t=t.replace(/^www\./,"")).split("/")[0];return r?.split(":")[0]||null}catch(e){return null}})(e);let r="pk_SDViFiouRqKwmhMyKrGTAQ";if(!t||!r)return null;let a=new URLSearchParams({size:"128",format:"png",fallback:"monogram",retina:"true",token:r});return`https://img.logo.dev/${encodeURIComponent(t)}?${a.toString()}`})(_.website||_.manager?.email),T=$&&$.length>0,M=(0,m.f)(A);(0,r.useEffect)(()=>{a?(L(a),S(!1)):U?(L(U),S(!0)):(L(null),S(!1))},[a,U]);let P=e=>{let[t]=e;q.close(),L(t?.filename||null)};return(0,t.jsx)(x,{children:(0,t.jsxs)(l.f,{px:1.5,direction:"row",children:[(0,t.jsx)(l.f,{alignSelf:"center",fontSize:0,flexShrink:0,children:(0,t.jsxs)(g,{logoUrl:k,children:[(0,t.jsx)(n.f,{content:_?.name,src:M,onClick:y?()=>{q.show({content:(0,t.jsx)(p.f,{category:"avatar",entity:j,entityId:_?.id,filters:{category:"avatar"},onMediaAdd:P,refetch:C,type:"image"}),title:"Avatar"})}:void 0,style:{cursor:y?"pointer":"default"}}),y&&(0,t.jsx)(b,{className:"edit-text",children:"Edit"})]})}),(0,t.jsxs)(l.f,{pl:1.5,flex:T?1:void 0,minWidth:T?0:void 0,children:[(0,t.jsxs)(s.f,{color:"text.primary",fontSize:17,children:[I?(0,t.jsx)(f.f,{href:I,sx:{color:"secondary.main"},children:_?.name}):_?.name,_?.description&&(_?.descriptionLink?(0,t.jsx)(f.f,{href:_?.descriptionLink,target:"_blank",underline:"none",rel:"noopener noreferrer",children:(0,t.jsx)(s.f,{color:"text.secondary",variant:"body2",fontSize:14,mb:.5,children:_?.description})}):(0,t.jsx)(s.f,{color:"text.secondary",variant:"body2",fontSize:14,mb:.5,children:_?.description})),_?.website&&(0,t.jsx)(f.f,{href:_?.website.startsWith("http")?_?.website:`http://${_?.website}`,sx:{verticalAlign:"sub"},rel:"nofollow noopener noreferrer",target:"_blank",children:(0,t.jsx)(c.default,{color:"secondary",sx:{fontSize:"16px",ml:.75,mb:"1px"}})})]}),T&&(0,t.jsxs)(l.f,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[(0,t.jsxs)(s.f,{color:"text.secondary",variant:"body2",fontSize:14,minWidth:0,children:[(0,t.jsx)(o.f,{component:"span",children:"Related party: "}),$.map((e,r)=>(0,t.jsxs)("span",{children:[r>0&&", ",(0,t.jsx)(f.f,{href:`/dashboard/customers/view?id=${e.id}`,color:"secondary",underline:"hover",children:e.name})]},e.id))]}),v&&!!w&&(0,t.jsxs)(i.f,{onClick:w,type:"button",size:"small",variant:"contained",color:"secondary",sx:{fontSize:"12px",height:"24px",flexShrink:0},children:[(0,t.jsx)(d.default,{sx:{fontSize:"12px",mr:.5}}),"Edit"]})]}),v&&!T&&(0,t.jsx)(l.f,{direction:"row",justifyContent:"flex-start",children:!!w&&(0,t.jsxs)(i.f,{onClick:w,type:"button",size:"small",variant:"contained",color:"secondary",sx:{fontSize:"12px",height:"24px"},children:[(0,t.jsx)(d.default,{sx:{fontSize:"12px",mr:.5}}),"Edit"]})})]})]})})}],443919)},894842,e=>{"use strict";e.s(["f",0,e=>e&&!e.allowed?e.reason:void 0])},436703,e=>{"use strict";e.s(["f",0,e=>{let t=e&&e.length>0&&e.find(e=>e.medium?.category==="avatar");if(!t)return null;let r=t?.medium?.meta?.thumbnails,a=r?.find?.(e=>"small"===e.name);return a?.relativePath||t.medium.filename||null}])},588964,e=>{"use strict";var t=e.i(391398),r=e.i(691567),a=e.i(668921),n=e.i(152078),o=e.i(471973),s=e.i(606255),i=e.i(984636),l=e.i(530252),c=e.i(813843),d=e.i(115871),u=e.i(544005);let m={options:[],error:!1,helperText:"",stackProps:{},formControlProps:{},labelLeft:!1},h=e=>{let r=(0,u.f)(e,m),{label:h,options:p,error:x,helperText:g,stackProps:b={},formControlProps:v={},labelLeft:y}=r,_=e=>{let{children:r}=e;return(0,t.jsx)(t.Fragment,{children:r})};return(0,t.jsxs)(a.f,{sx:{m:3},error:x,variant:"standard",...v,children:[(0,t.jsxs)(c.f,{...y&&f,children:[h&&(0,t.jsx)(s.f,{id:"radio-group",color:"secondary",children:h}),(0,t.jsx)(i.f,{...r,"aria-labelledby":"radio-group",children:(0,t.jsx)(c.f,{...b,children:p.map(e=>{let{value:r,label:a,icon:o,ParentComponent:s=_}=e;return(0,t.jsx)(s,{children:(0,t.jsx)(n.f,{value:r,control:(0,t.jsx)(l.f,{color:"secondary"}),label:(0,t.jsxs)(c.f,{direction:"row",alignItems:"center",spacing:1,children:[o,(0,t.jsx)(d.f,{children:a})]})})})})})})]}),(0,t.jsx)(o.f,{children:g})]})};h.propTypes={label:r.default.string,options:r.default.arrayOf(r.default.shape({label:r.default.string.isRequired,value:r.default.any.isRequired,ParentComponent:r.default.elementType})),error:r.default.bool,helperText:r.default.string,stackProps:r.default.object,formControlProps:r.default.object,labelLeft:r.default.bool};let f={direction:"row",alignItems:"center",flexWrap:"wrap",spacing:1};e.s(["f",0,h])},39059,e=>{"use strict";var t=e.i(159080);let r=t.f`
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
`,a=t.f`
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
`,n=t.f`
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
`;e.s(["u",0,c,"q",0,o,"_",0,i,"x",0,a,"k",0,r,"f",0,s,"l",0,l,"V",0,n])},207646,e=>{"use strict";e.s(["f",0,[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]])},292802,e=>{"use strict";e.s(["f",0,[{label:"Owner",value:"owner"},{label:"Manager",value:"manager"},{label:"User",value:"user"}]])},697871,e=>{"use strict";var t=e.i(391398),r=e.i(191788),a=e.i(432171),n=e.i(422411),o=e.i(424894),s=e.i(738251),i=e.i(799083),l=e.i(76381),c=e.i(813843),d=e.i(652148),u=e.i(115871),m=e.i(56271),h=e.i(577372),f=e.i(403901),p=e.i(588964),x=e.i(546788),g=e.i(594301),b=e.i(21557),v=e.i(510447),y=e.i(894842),_=e.i(494575),j=e.i(498813),I=e.i(39059),$=e.i(219281),w=e.i(824451),C=e.i(292802),q=e.i(74633);e.i(167241);var A=e.i(256829),L=e.i(164056),k=e.i(658524),S=e.i(159974),U=e.i(589200),T=e.i(524057),M=e.i(207646),P=e.i(255419);let F=e=>{let{showStatus:r=!1,emailDisabled:a=!1,emailRefusal:o}=e,{control:s,formState:{errors:i}}=(0,n.M)();return(0,t.jsxs)(c.f,{width:"100%",gap:1,children:[(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(n.e,{name:"nameFirst",control:s,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(L.f,{variant:"standard",color:"secondary",label:"First name",value:r,onChange:a,error:!!i?.nameFirst,fullWidth:!0})}}),(0,t.jsx)(n.e,{name:"nameLast",control:s,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(L.f,{variant:"standard",color:"secondary",label:"Last name",value:r,onChange:a,error:!!i?.nameLast,fullWidth:!0})}})]}),(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(n.e,{name:"email",control:s,defaultValue:"",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(L.f,{variant:"standard",color:"secondary",label:"Email",type:"email",value:r,onChange:n,disabled:a,error:!!i?.email,helperText:o,FormHelperTextProps:P.f,fullWidth:!0})}}),(0,t.jsx)(n.e,{name:"phone",control:s,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(L.f,{variant:"standard",color:"secondary",label:"Mobile",value:r,onChange:a,error:!!i?.phone,fullWidth:!0})}})]}),r&&(0,t.jsx)(n.e,{name:"status",control:s,defaultValue:"active",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsxs)(U.f,{variant:"standard",color:"secondary",fullWidth:!0,children:[(0,t.jsx)(T.f,{children:"Status"}),(0,t.jsx)(k.f,{value:r,onChange:a,error:!!i?.status,children:M.f.map(e=>(0,t.jsx)(S.f,{value:e.value,children:e.label},e.value))})]})}}),(0,t.jsx)(n.e,{name:"userId",control:s,defaultValue:null,render:e=>(0,t.jsx)("input",{type:"hidden",...e})})]})};var R=e.i(122965),E=e.i(159080);let H=E.f`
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
`,z=E.f`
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
`,O=E.f`
  query GetAdminAccountAllLocationIds($accountId: Int!) {
    location: Location(
      where: { Account_Locations: { Account: { Admins: { adminId: { _eq: $accountId } } } } }
      limit: 10000
    ) {
      id
    }
  }
`,G=E.f`
  query GetAccountUserRestrictedLocations($accountUserId: Int!) {
    restrictedLocations: Location_Account_User(where: { accountUserId: { _eq: $accountUserId } }) {
      id
      locationId
    }
  }
`,N=["customer_user","admin_user"],W=[{label:"Yes",value:"yes"},{label:"No",value:"no"}],B=[],V=[],K=e=>Object.values(e).flatMap(e=>{if(!e||"object"!=typeof e)return[];if("type"in e){let{message:t}=e;return t?[t]:[]}return K(e)}),Q={title:{fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"},locationError:{border:0,borderColor:_.f.COLOUR.danger,borderLeftWidth:"0.25rem",borderStyle:"solid",borderRadius:"0.25rem",m:0,pl:1},radioGroup:{direction:"row",spacing:0,m:0},radioGroupError:{borderLeft:"3px solid #d32f2f",direction:"row",spacing:0,m:0,pl:1}};e.s(["f",0,e=>{let{userId:_,accountId:L,accountType:k,submit:S}=e,{hasRole:U,user:T}=(0,g.f)(),M=(0,b.f)(),P=(0,r.useMemo)(()=>_?[_]:B,[_]),E=(0,r.useMemo)(()=>!_&&L?[Number(L)]:V,[_,L]),{emailOf:D,statusOf:J,mayAddUser:X}=(0,v.f)(P,E),Y=_?D(_):void 0,{reference:Z,pagination:ee}=(0,R.f)(),et=U(["admin_owner","admin_manager"]),er=!(U("admin_user")&&"admin"===k),ea=_?J(_,L?Number(L):null)?.allowed===!0:!!L&&X(Number(L)),[en,eo]=(0,r.useState)(!0),[es,ei]=(0,r.useState)(""),[el,ec]=(0,r.useState)(!1),[ed,eu]=(0,r.useState)(!1),[em,eh]=(0,r.useState)(""),[ef,ep]=(0,r.useState)(null),[ex,eg]=(0,r.useState)(!1),eb=(0,r.useRef)(!1),ev=[...C.f];switch(k){case"supplier":ev.push({label:"Operative",value:"contractor"});break;case"admin":ev.push({label:"Helpdesk",value:"helpdesk"})}let ey=!L||"customer"!==k,{data:e_,loading:ej}=(0,a.t)(j.a,{skip:ey,variables:{accountId:L,excludeUserId:_??-1}}),eI="customer"===k&&!!L&&!ey&&!ej&&!((e_?.accountUsers?.length??0)>0),e$="customer"===k&&!!L,ew=(0,n.G)({defaultValues:{id:_,accountId:L,position:null,role:null,isContact:void 0,location:void 0},resolver:(0,o.yupResolver)(x.f),context:{hasRole:(0,$.G)(k,U)&&!!L,showStatus:ea,hasLocation:!N.includes(T.role)&&N.includes(es),adminImplicitLocations:"admin"===k&&"admin_user"===es&&!_&&!ex,hasOneOwner:en,isCustomerAccount:e$,mustKeepContactUser:eI,contactRulesStillLoading:e$&&ej}}),{control:eC,errors:eq,handleSubmit:eA,watch:eL,reset:ek,setValue:eS}=ew,eU=eL("role"),eT=eL("location");(0,r.useEffect)(()=>{eU?.value&&ei(`${k}_${eU?.value}`)},[k,eU?.value]);let{data:{user:eM}={user:null},loading:eP}=(0,a.t)(H,{skip:!_,variables:{userId:_,accountId:L,includeAccount:!!L},onCompleted:e=>{let{user:t}=e;if(!t)return;let r=t.accounts?.find(e=>{let{account:t}=e;return t.id===Number(L)}),a={id:t.id,accountId:r?.account.id||L||null,nameFirst:t.nameFirst||"",nameLast:t.nameLast||"",email:t.email||"",phone:t.phone||"",invoiceThreshold:t.invoiceThreshold,quoteThreshold:t.quoteThreshold,position:null,isContact:"",status:t.status||"active",meta:t.meta,...r?{accountUserId:r.id,accountId:r.account.id,role:ev?.find?.(e=>e?.value===r?.role),position:r.position||null,isContact:!0===r.isContact?"yes":"no",status:r.status||"active",location:"admin"===k&&"user"===r.role?void 0:r.userLocations.map(e=>e.accountLocationId),modules:r.modules}:{}};ec(!0),ek(a),ei(`${k}_${a.role?.value||""}`),ep(a.accountUserId||null)}});(0,a.t)(j.R,{skip:!L,variables:{accountId:L,userId:_},onCompleted:e=>{let{accountUsers:t}=e;eo(!(t.length>0))}});let eF="admin_user"===es,eR=null!=h.f[es]&&_!==T.id&&er,{data:eE}=(0,a.t)(O,{skip:!eF||null==L,variables:{accountId:L}}),eH=(0,r.useMemo)(()=>eE?.location?.map(e=>e.id)??[],[eE]),{data:{restrictedLocations:ez=[]}={restrictedLocations:[]},loading:eO}=(0,a.t)(G,{skip:!eF||!ef,variables:{accountUserId:ef}});(0,r.useEffect)(()=>{eF?!ef||eO||ed||(eS("location",ez.map(e=>e.locationId)),eu(!0)):eu(!1)},[ef,ed,eF,ez,eO,eS]),(0,r.useEffect)(()=>{!eb.current||eF||_||(eS("location",void 0),eg(!1)),eb.current=eF},[eF,eS,_]);let{data:{location:eG,meta:eN}={location:[],meta:{aggregate:{totalCount:0}}},loading:eW}=(0,a.t)(I.u,{skip:eF||!L,variables:{accountId:L,...ee}}),{data:{location:eB,meta:eV}={location:[],meta:{aggregate:{totalCount:0}}},loading:eK}=(0,a.t)(z,{skip:!eF||!L,variables:{accountId:L,q:""!==em?`%${em}%`:null,...ee}}),eQ=eF?eB:eG,eD=eF?eV:eN,eJ=eF?eK:eW,eX="admin"===k&&eF&&!_&&!ex,eY=(0,r.useCallback)(e=>t=>{eF&&eg(!0),t.target.checked?eS("location",[...new Set([...eT??[],e])]):eS("location",(eT??[]).filter(t=>t!==e))},[eF,eT,eS]),eZ=(0,r.useMemo)(()=>[{sortable:!1,minWidth:10,field:"id",headerName:"",renderHeader:()=>{if(!eF||0===eH.length)return null;let e=Array.isArray(eT)?eT:[],r=eH.length>0&&eH.every(t=>e.includes(t)),a=e.length>0;return eX?(0,t.jsx)(i.f,{color:"secondary",checked:!1,indeterminate:!1,onChange:e=>{e.target.checked&&(eg(!0),eS("location",[...eH]))},inputProps:{"aria-label":"Select all locations"}}):(0,t.jsx)(i.f,{color:"secondary",checked:r,indeterminate:a&&!r,onChange:e=>{eg(!0),e.target.checked?eS("location",[...eH]):eS("location",[])},inputProps:{"aria-label":"Select all locations"}})},renderCell:e=>{let{row:r}=e;return r.id?(0,t.jsx)(i.f,{color:"secondary",checked:!eX&&!!eT?.includes(r.id),onChange:eY(r.id)}):null}},{sortable:!1,flex:1,field:"name",headerName:"Name"},{sortable:!1,flex:1,field:"address",headerName:"Address",renderCell:e=>{let{row:r}=e;return r.address?(0,t.jsxs)(c.f,{children:[(0,t.jsx)(u.f,{children:r.address.addressLine1}),(0,t.jsx)(u.f,{children:r.address.postCode})]}):(0,t.jsx)(u.f,{children:"Please add"})}},...eF?[{sortable:!1,flex:1,field:"customer",headerName:"Customer",renderCell:e=>{let{row:r}=e;return r.customerId&&r.customer?(0,t.jsx)(A.f,{color:"secondary",href:`/dashboard/customers/view?id=${r.customerId}`,onClick:e=>e.stopPropagation(),children:r.customer}):null}}]:[]],[eH,eX,eF,eT,eY,eg,eS]),e0=(0,r.useMemo)(()=>(eQ??[]).map(e=>({id:eF?e.id:e.accountLocations?.[0]?.id,name:e.name,customer:e.customer?.name,customerId:e.customer?.id,address:e.addresses?.[0]?.address})),[eF,eQ]);if(eP)return(0,t.jsx)(c.f,{sx:{width:"100%",alignItems:"center"},children:(0,t.jsx)(l.f,{color:"secondary"})});let e1={id:(0,$.G)(k,U)};return(0,t.jsx)(n.p,{...ew,children:(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:eA(e=>{let t="admin"===k&&eF&&!_&&!ex&&er&&eH.length>0?{...e,location:[...eH]}:e,r=eR?(0,f.f)(e.modules,h.f[es]?.map(e=>e.name)??[]):void 0;S(r?{...t,modules:r}:t)},e=>{M.show({content:`The user was not saved: ${K(e).join("; ")}`,severity:"error"})}),children:[(0,t.jsx)(F,{showStatus:ea,emailDisabled:!!_&&Y?.allowed!==!0,emailRefusal:(0,y.f)(Y)}),L&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.f,{paddingTop:1,children:[(0,$.G)(k,U)&&(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(n.e,{name:"role",control:eC,render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(w.f,{value:r,onChange:(e,t)=>a(t),label:"Role",options:ev,variant:"standard",color:"secondary",error:!!eq?.role,helperText:eq?.role?.message||eq?.role?.value?.message})}},el?"role-edit-mode":"role-create-mode")}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(n.e,{name:"position",control:eC,render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:r||"",onChange:e=>a(e.target.value||null),InputLabelProps:{shrink:!!r},label:"Position / Job title",variant:"standard",color:"secondary"})}})}),(0,$.u)({accountType:k,role:eU?.value,hasRole:U})&&eM?.id!==T.id&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(n.e,{name:"invoiceThreshold",control:eC,render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:r,onChange:a,InputLabelProps:{shrink:!!r},label:"Threshold limit / Invoice",variant:"standard",color:"secondary"})}})}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(n.e,{name:"quoteThreshold",control:eC,render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:r,onChange:a,InputLabelProps:{shrink:!!r},label:"Threshold limit / Quote",variant:"standard",color:"secondary"})}})})]}),(0,t.jsxs)(c.f,{marginBottom:1,paddingTop:1,children:[(0,t.jsx)(u.f,{sx:Q.title,children:"Contact user"}),(0,t.jsx)(n.e,{name:"isContact",control:eC,render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(p.f,{formControlProps:{sx:{m:0}},stackProps:eq.isContact?Q.radioGroupError:Q.radioGroup,error:!!eq.isContact,value:r,onChange:a,options:W,labelLeft:!0,helperText:eq.isContact?.message})}},el?"contact-edit-mode":"contact-create-mode")]}),eR&&(0,t.jsx)(m.f,{role:es})]}),N.includes(es)&&_!==T.id&&er&&(0,t.jsxs)(s.f,{sx:eq.location?Q.locationError:{},children:[(0,t.jsx)(u.f,{sx:Q.title,children:"Locations"}),eF&&et&&(0,t.jsx)(d.f,{fullWidth:!0,value:em,onChange:e=>{eh(e.target.value),Z.onTableStateChange(e=>({...e,currentPage:0}))},InputLabelProps:{shrink:!!em},label:"Search locations",variant:"standard",color:"secondary",sx:{mb:1}}),(0,t.jsx)(q.s,{...Z,columnVisibilityModel:e1,totalCount:eD.aggregate.totalCount,columns:eZ,loading:eJ,rows:e0,autoHeight:!0}),(0,t.jsx)(n.e,{control:eC,name:"location",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)("input",{type:"hidden",value:r,onChange:a})}})]})]}),_&&(0,t.jsx)(n.e,{control:eC,name:"id",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)("input",{type:"hidden",value:r,onChange:a})}}),L&&(0,t.jsx)(n.e,{control:eC,name:"accountId",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)("input",{type:"hidden",value:r,onChange:a})}}),ef&&(0,t.jsx)(n.e,{control:eC,name:"accountUserId",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)("input",{type:"hidden",value:r,onChange:a})}})]})})}],697871)},56271,577372,403901,546788,498813,219281,e=>{"use strict";var t=e.i(391398),r=e.i(813843),a=e.i(115871);let n=[{label:"Job reports",name:"jobReports"},{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"}],o=[{label:"Job history (All)",name:"jobHistoryAll"},{label:"Job history (Supplier account)",name:"jobHistorySupplier"}],s={customer_user:n,admin_user:n,supplier_owner:o,supplier_manager:o,supplier_user:o,supplier_contractor:[{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"},...o]};e.s(["f",0,s],577372);var i=e.i(191788),l=e.i(422411),c=e.i(152078),d=e.i(799083),u=e.i(738251);let m={fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"};e.s(["f",0,e=>{let{role:n}=e,{control:o,watch:h,setValue:f}=(0,l.M)(),p=!!h("modules.jobHistoryAll"),x=(0,i.useMemo)(()=>s[n]||[],[n]);return(0,i.useEffect)(()=>{p&&f("modules.jobHistorySupplier",!1,{shouldDirty:!0})},[p,f]),(0,t.jsxs)(u.f,{children:[(0,t.jsx)(a.f,{sx:m,children:"Permissions"}),(0,t.jsx)(r.f,{direction:"row",flexWrap:"wrap",alignItems:"center",useFlexGap:!0,sx:{gap:1,rowGap:.5},children:x.map(e=>{let r="jobHistorySupplier"===e.name&&p;return(0,t.jsx)(l.e,{name:`modules.${e.name}`,control:o,render:a=>{let{value:n,onChange:o}=a;return(0,t.jsx)(c.f,{disabled:r,sx:{alignItems:"center",m:0,"& .MuiFormControlLabel-label":{lineHeight:1.25}},control:(0,t.jsx)(d.f,{color:"secondary",checked:!!n,disabled:r,onChange:e=>o(e.target.checked),sx:{p:"9px"}}),label:e.label})}},e.name)})})]})}],56271);let h=["finances","quotes","jobReports","ppmSchedules","jobHistoryAll","jobHistorySupplier"];e.s(["f",0,(e,t)=>{if(!t.length)return;let r=e??{};return Object.fromEntries(h.map(e=>[e,t.includes(e)&&!0===r[e]]))}],403901);var f=e.i(426778);let p="This account must keep at least one contact user. Set another user as contact first, or add a new contact user.",x=(0,f.t)().shape({id:(0,f.H)().nullable().optional(),accountId:(0,f.H)().nullable().optional(),nameFirst:(0,f.x)().required("Enter a first name"),nameLast:(0,f.x)().required("Enter a last name"),email:(0,f.x)().required("Enter an email address").email("Enter a valid email address"),phone:(0,f.x)().required("Enter a mobile number"),status:(0,f.x)().when("$showStatus",(e,t)=>{let[r]=e;return r?t.oneOf(["active","inactive"],"Choose a status").required("Choose a status"):t}),invoiceThreshold:(0,f.H)().nullable().transform(e=>isNaN(e)?null:e),quoteThreshold:(0,f.H)().nullable().transform(e=>isNaN(e)?null:e),role:(0,f.t)().nullable().shape({label:(0,f.x)(),value:(0,f.x)().when(["$hasRole","$hasOneOwner","accountId"],(e,t)=>{let[r,a,n]=e;return r?a?t.oneOf(["owner"],`Each account must have a designated owner.
            If you would like to change the account type on this user,
            please create another user account and designate this new account as an owner.`).required("Role is required"):n&&"number"==typeof n&&n>0?t.required("Role is required"):t.nullable():t.nullable()})}).when(["$hasRole","accountId"],(e,t)=>{let[r,a]=e;return r&&a&&"number"==typeof a&&a>0?t.required("Role is required"):t.nullable()}),userId:(0,f.H)().nullable().optional(),accountUserId:(0,f.H)().nullable().optional(),position:(0,f.x)().nullable().transform(e=>""===e?null:e).when("accountId",{is:e=>!!e,then:()=>(0,f.x)().nullable(),otherwise:()=>(0,f.x)().nullable()}),isContact:(0,f.x)().when("accountId",{is:e=>!!e,then:()=>(0,f.x)().when(["$isCustomerAccount","$mustKeepContactUser","$contactRulesStillLoading"],(e,t)=>{let[r,a,n]=e;return n?t.test("contact-rules-loading","Contact rules are still loading. Try again in a moment.",()=>!1):r&&a?t.oneOf(["yes"],p).required(p):t.oneOf(["yes","no"],"Choose whether this is a contact user").required("Choose whether this is a contact user")}),otherwise:()=>(0,f.x)().nullable().optional()}),location:(0,f.k)().of((0,f.H)().integer().required()).when(["$hasLocation","$adminImplicitLocations"],(e,t)=>{let[r,a]=e;return!r||a?t.nullable().optional():t.required("Choose the locations this user can see")})});e.s(["f",0,x],546788);var g=e.i(159080);let b=g.f`
  query FindOwnersByAccount($accountId: Int, $userId: Int) {
    accountUsers: Account_User(
      where: { role: { _eq: "owner" }, accountId: { _eq: $accountId }, userId: { _neq: $userId } }
    ) {
      id
      role
    }
  }
`,v=g.f`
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
`;e.s(["a",0,v,"R",0,b],498813);var y=e.i(948574);e.s(["G",0,(e,t)=>"customer"!==e&&"supplier"!==e||t([...y.x,...y.H,...y.z,...y.Q]),"u",0,e=>{let{accountType:t,role:r,hasRole:a}=e;return a(["admin_owner","customer_owner","supplier_owner"])?!["admin_owner","customer_owner","supplier_owner"].includes(`${t}_${r}`):a(["customer_manager","supplier_manager"])?["admin_user","customer_user","supplier_user"].includes(`${t}_${r}`):!!a(["admin_manager"])&&["admin_user","customer_user","supplier_user","customer_manager","supplier_manager"].includes(`${t}_${r}`)}],219281)},510447,e=>{"use strict";var t=e.i(191788),r=e.i(185242);let a=[],n={},o={},s=e=>e.length?[...new Set(e)].sort((e,t)=>e-t).join(","):null;e.s(["f",0,function(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:a,l=(0,t.useMemo)(()=>s(e),[e]),c=(0,t.useMemo)(()=>s(i),[i]),d=(0,t.useMemo)(()=>({ids:l,accountIds:c}),[l,c]),{data:u,refetch:m}=(0,r.f)("/user/actions",{queryKey:`user-actions-${l??""}-${c??""}`,params:d,skip:!l&&!c}),h=u?.users??n,f=u?.accounts??o,p=(0,t.useCallback)(e=>h[e]?.editDetails,[h]),x=(0,t.useCallback)(e=>h[e]?.editEmail,[h]),g=(0,t.useCallback)((e,t)=>null!=t?h[e]?.editLinkStatus?.[t]:h[e]?.editStatus,[h]),b=(0,t.useCallback)(e=>p(e)?.allowed===!0,[p]);return{detailsOf:p,emailOf:x,statusOf:g,mayEditDetails:b,mayEditLink:(0,t.useCallback)((e,t)=>null!=t&&h[e]?.editLink[t]?.allowed===!0,[h]),mayAddUser:(0,t.useCallback)((e,t)=>{let r=f[e]?.addUser;return!!r&&(t?r[t]?.allowed===!0:Object.values(r).some(e=>{let{allowed:t}=e;return t}))},[f]),refetch:m}}])},884288,e=>{"use strict";var t=e.i(191788),r=e.i(511667),a=e.i(21557),n=e.i(974261),o=e.i(220303);let s=e=>void 0===e?void 0:e||null,i=e=>({position:e.position,isContact:"yes"===e.isContact,modules:e.modules,locationIds:e.location??void 0}),l=e=>({nameFirst:e.nameFirst,nameLast:e.nameLast,email:e.email,phone:e.phone,invoiceThreshold:s(e.invoiceThreshold),quoteThreshold:s(e.quoteThreshold)});e.s(["f",0,function(){let{failurePrefix:e=""}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{show:s}=(0,a.f)(),c=t=>{s({content:`${e}${t instanceof o.Q&&t.status<500?t.message:"The user could not be saved"}`,severity:t instanceof o.Q&&403===t.status?"warning":"error"})},[d]=(0,r.f)("/user",{queryKey:"user-add",method:"POST",baseUrl:n.M,onError:c}),[u]=(0,r.f)("/user/:userId",{queryKey:"user-edit",method:"PUT",baseUrl:n.M,onError:c}),m=(0,t.useCallback)(async e=>!!await d({body:e}),[d]),h=(0,t.useCallback)(async(e,t)=>!!await u({pathParams:{userId:e},body:t}),[u]),f=(0,t.useCallback)(e=>e.id?h(e.id,{...l(e),status:e.accountUserId?void 0:e.status,...e.accountUserId&&{link:{...i(e),id:e.accountUserId,role:e.role?.value,status:e.status}}}):m({...l(e),...i(e),accountId:e.accountId,role:e.role?.value||"user",status:e.status||"active"}),[m,h]);return{addUser:m,editUser:h,saveUser:f}}],884288)},741850,(e,t,r)=>{"use strict";var a=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var n=a(e.r(421506)),o=e.r(391398);r.default=(0,n.default)((0,o.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"}),"Language")},589200,e=>{"use strict";var t=e.i(668921);e.s(["f",()=>t.f])},658524,524057,255419,e=>{"use strict";var t=e.i(539117);e.s(["f",()=>t.f],658524);var r=e.i(231637);e.s(["f",()=>r.f],524057),e.s(["f",0,{disabled:!1}],255419)}]);