(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,218659,e=>{"use strict";var t=e.i(391398),a=e.i(280445),r=e.i(115871),n=e.i(813843),i=e.i(755548),o=e.i(587369);let s=(0,a.f)("img")({width:"300px",height:"250px"});e.s(["f",0,e=>{let{imageSrc:a,sx:l={},imageSx:u={},title:d,titleSx:c={},subtitleFirstLine:m,subtitleFirstLineSx:y={},subtitleSecondLine:p,subtitleSecondLineSx:f={},buttonText:g,onAction:h}=e,v=(0,o.f)("(max-width: 400px)");return(0,t.jsxs)(n.f,{sx:{...l,width:"100%",height:"100%"},justifyContent:"center",alignItems:"center",spacing:2,color:"#757575",children:[(0,t.jsx)(s,{src:a,sx:{...u,width:v?"250px":"300px"}}),(0,t.jsx)(r.f,{typography:"h5",sx:{...c},children:d}),(0,t.jsxs)(n.f,{alignItems:"center",sx:{padding:"0px 10px",textAlign:"center"},children:[(0,t.jsx)(r.f,{sx:{...y},children:m}),(0,t.jsx)(r.f,{sx:{...f},children:p})]}),g&&h&&(0,t.jsx)(i.f,{variant:"contained",color:"secondary",onClick:h,children:g})]})}])},526374,e=>{"use strict";var t=e.i(391398),a=e.i(443103),r=e.i(432171),n=e.i(247297),i=e.i(515523),o=e.i(987171),s=e.i(738251),l=e.i(76381),u=e.i(773831),d=e.i(388866),c=e.i(901004),m=e.i(522507),y=e.i(813843),p=e.i(652148),f=e.i(191788),g=e.i(514707),h=e.i(498681),v=e.i(21557),_=e.i(190844),x=e.i(886292),b=e.i(59626),$=e.i(552987),E=e.i(731349),T=e.i(330774);let w=(0,o.t)({trim:!0}),q=(0,g.f)(m.U)({"& .MuiPaper-root":{borderRadius:"12px"}});e.s(["f",0,e=>{let{hideTagsList:o=!1,entityId:m,entity:g,values:I=[],name:S="tags",setValue:j=()=>{},refetchQueries:A=[],showAllTags:R=!1,preloadTags:O=!1,slaJobTimings:k=null,removeTagTarget:M}=e,[Y,L]=(0,f.useState)(null),[V,G]=(0,f.useState)(""),[P,N]=(0,f.useState)(""),C=(0,f.useRef)(null),B=!!Y,F=(0,f.useCallback)(()=>{null!==C.current&&(clearTimeout(C.current),C.current=null)},[]),U=(0,f.useCallback)(e=>{F(),C.current=setTimeout(()=>{C.current=null,G(e.trim())},500)},[F]);(0,f.useEffect)(()=>()=>F(),[F]);let H=(0,v.f)(),z=(0,h.f)().can("taxonomy.manage"),{data:{tags:K}={tags:[]},loading:D}=(0,r.t)(x.J,{skip:!m||!B&&!O,variables:{entityId:m,entity:g},onCompleted:e=>{let{tags:t}=e;j(S,t)}}),{data:{tags:Q}={tags:[]},loading:W}=(0,r.t)(x.r,{skip:!Y,variables:{entityId:m??-1,entity:g,q:""!==V?`%${V}%`:null}}),{createTag:J,updateTag:X,attachTag:Z,removeLink:ee,creating:et,updating:ea,attaching:er,removing:en}=(0,b.f)({onError:e=>{H.show({content:`Error: ${e.message}`,severity:"error"})},refetchQueries:["GetEntityTags","GetTagsForEntity",...A]}),ei=async(e,t)=>{if("string"==typeof t)return;let r=new Set(a.uniqBy([...K,...I],e=>e.tag?.id).map(e=>e.tag.id));if(t&&"inputValue"in t&&m){let e=await J(t.inputValue??"");e&&await Z(e.id,[{entity:g,entityId:m}])}else if(t&&"value"in t&&m){if(r.has(Number(t.value)))return;await Z(Number(t.value),[{entity:g,entityId:m}])}else if(t&&"inputValue"in t){let e=await J(t.inputValue??"");if(!e)return;j(S,a.uniqBy([...I,{id:null,tag:e}],e=>e.tag.id))}else t&&"value"in t&&t.value&&"label"in t&&t.label&&"meta"in t&&t.meta&&j(S,a.uniqBy([...I,{id:null,tag:{id:Number(t.value),name:t.label,meta:t.meta}}],e=>e.tag.id))},eo=(0,f.useCallback)((e,t)=>{let a=w(e,t),r=t.inputValue.trim(),n=e.some(e=>"label"in e&&r===e.label);return""===r||n||a.push({inputValue:r,label:`Add "${r}"`,value:r}),a},[]),es=(0,f.useCallback)(e=>"string"==typeof e?e:e.inputValue?e.inputValue:e.label,[]),el=async(e,t)=>{let a=await X(e,t);a&&j(S,I.map(t=>t.tag.id===e?{...t,tag:a}:t))},eu=e=>{let{tagId:t,color:a}=e;return el(t,{meta:{color:a}})},ed=e=>{let{tagId:t,name:a}=e;return el(t,{name:a})},ec=(0,f.useMemo)(()=>a.uniqBy([...K,...I],e=>e.tag?.id),[K,I]),em=(0,f.useMemo)(()=>Q.filter(e=>!(0,T.f)(e)).filter(e=>!ec.some(t=>t.tag.id===e.id)).map(e=>({label:e.name,value:e.id,meta:e.meta})),[Q,ec]),ey=(0,f.useMemo)(()=>(0,E.R)(ec),[ec]);return(0,t.jsxs)(y.f,{direction:"row",alignItems:"center",children:[!o&&(0,t.jsx)($.f,{tags:ec,handleDeleteTagEntity:e=>{if(m)return ee(e);j(S,I.filter((t,a)=>a!==e))},showAllTags:R,slaJobTimings:k,removeTagTarget:M}),(0,t.jsx)(q,{id:B?"tags-popover":void 0,open:B,anchorEl:Y,onClose:()=>{F(),G(""),N(""),L(null)},anchorOrigin:{vertical:"top",horizontal:"right"},children:(0,t.jsxs)(s.f,{sx:{maxHeight:"80vh",width:"280px",p:"10px",pt:"5px"},children:[(0,t.jsx)(i.f,{freeSolo:!0,selectOnFocus:!0,clearOnBlur:!0,handleHomeEndKeys:!0,clearOnEscape:!0,disabled:D,inputValue:P,options:[...em],onChange:(e,t)=>{if(null===t){F(),G(""),N("");return}"string"==typeof t||(F(),G(""),N("")),ei(e,t)},onInputChange:(e,t,a)=>{if("input"===a){N(t),U(t);return}F(),G(""),"clear"===a||"reset"===a?N(""):N(t)},filterOptions:z?eo:w,getOptionLabel:es,renderOption:(e,a)=>(0,t.jsx)(c.f,{...e,children:a.label}),renderInput:e=>(0,t.jsx)(p.f,{...e,variant:"standard",color:"secondary",label:"Search tag",InputProps:{...e.InputProps,endAdornment:(0,t.jsxs)(t.Fragment,{children:[W||et||er?(0,t.jsx)(l.f,{color:"inherit",size:20}):null,e.InputProps.endAdornment]})}}),sx:{pl:"16px",pr:"16px"}}),D||en||ea?(0,t.jsx)(y.f,{width:"100%",alignItems:"center",p:4,children:(0,t.jsx)(l.f,{color:"secondary"})}):(0,t.jsx)(d.f,{children:ey?.map(e=>{let a=(0,T.f)(e.tag);return(0,t.jsx)(_.f,{tagEntityId:e.id??e.tag.id,tagId:e.tag.id,name:e.tag.name,color:(0,E.f)(e.tag.meta),editable:!a,onDelete:o||a?void 0:()=>(e=>{if(m&&null!=e.id)return ee(e.id);j(S,I.filter(t=>t.tag.id!==e.tag.id))})(e),onColorChange:eu,onNameChange:ed},e.tag.id)})})]})}),(0,t.jsx)(u.f,{color:"black",onClick:e=>{e.stopPropagation(),F(),G(""),N(""),L(e.currentTarget)},children:(0,t.jsx)(n.default,{sx:{height:"16px",width:"16px"}})})]})}])},59626,694426,e=>{"use strict";var t=e.i(159080),a=e.i(98926),r=e.i(511667);let n=function(){let{onError:e,refetchQueries:t}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=(0,a.f)(),[i,{isLoading:o}]=(0,r.f)("/taxonomy",{queryKey:"taxonomy-create",method:"POST",onError:e}),[s,{isLoading:l}]=(0,r.f)("/taxonomy/:taxonomyId",{queryKey:"taxonomy-update",method:"PUT",onError:e}),u=async e=>(e&&t?.length&&await n.refetchQueries({include:t}),e);return{createTaxonomy:async e=>u(await i({body:e})),updateTaxonomy:async(e,t)=>u(await s({body:t,pathParams:{taxonomyId:e}})),creating:o,updating:l}};e.s(["f",0,n],694426);let i=t.f`
  fragment TagWriteFields on Taxonomy {
    name
    meta
    clientMeta
  }
`,o=e=>{let{id:t,name:a,meta:r}=e;return{id:t,name:a,meta:r}};e.s(["f",0,function(){let{onError:e,refetchQueries:t}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s=(0,a.f)(),{createTaxonomy:l,updateTaxonomy:u,creating:d,updating:c}=n({onError:e,refetchQueries:t}),[m,{isLoading:y}]=(0,r.f)("/taxonomy/tags/attach",{queryKey:"tag-attach",method:"POST",onError:e}),[p]=(0,r.f)("/taxonomy/tags/detach",{queryKey:"tag-detach",method:"POST",onError:e}),[f,{isLoading:g}]=(0,r.f)("/taxonomy/tags/links/:linkId",{queryKey:"tag-link-remove",method:"DELETE",onError:e}),h=async e=>(e&&t?.length&&await s.refetchQueries({include:t}),e);return{createTag:async e=>{let t=await l({type:"tags",status:"active",name:e,meta:{color:"#0679d8"},isGroup:!1});return t&&o(t)},updateTag:async(e,t)=>{let a=await u(e,t);if(a)return s.writeFragment({id:s.cache.identify({__typename:"Taxonomy",id:e}),fragment:i,data:{name:a.name,meta:a.meta,clientMeta:a.meta}}),o(a)},attachTag:async(e,t)=>h(await m({body:{taxonomyId:e,targets:t}})),detachTag:async(e,t)=>h(await p({body:{taxonomyId:e,targets:t}})),removeLink:async e=>h(await f({pathParams:{linkId:e}})),creating:d,updating:c,attaching:y,removing:g}}],59626)},886292,e=>{"use strict";var t=e.i(159080);let a=t.f`
  query GetTagsForEntity(
    $entityId: Int!
    $entity: String!
    $q: String
    $limit: Int = 50
    $offset: Int = 0
  ) {
    tags: Taxonomy(
      where: {
        name: { _ilike: $q }
        status: { _eq: "active" }
        type: { _eq: "tags" }
        _not: {
          _or: [
            { clientMeta: { _contains: { isSystemTag: true } } }
            { name: { _eq: "Follow on job" } }
            { name: { _eq: "Remedial quote" } }
            { name: { _eq: "On hold" } }
            { name: { _eq: "Time held" } }
            { clientMeta: { _has_key: "systemTagKey" } }
            { Taxonomy_Entities: { entity: { _eq: $entity }, entityId: { _eq: $entityId } } }
          ]
        }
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
`,r=t.f`
  query GetEntityTags($entityId: Int!, $entity: String!) {
    tags: Taxonomy_Entity(
      where: {
        entity: { _eq: $entity }
        entityId: { _eq: $entityId }
        Taxonomy: { status: { _eq: "active" }, type: { _eq: "tags" } }
      }
      order_by: { id: desc }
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
  }
`,n=t.f`
  query GetTagsForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(
      where: { name: { _ilike: $q }, status: { _eq: "active" }, type: { _eq: "tags" } }
      limit: $limit
      offset: $offset
      order_by: { id: desc }
    ) {
      value: id
      label: name
    }
  }
`;e.s(["J",0,r,"r",0,a,"T",0,n])},694508,2261,e=>{"use strict";var t,a,r=((t={}).WEEKLY="Weekly",t.MONTHLY="Monthly",t.QUARTERLY="Quarterly",t.EVERY_SIX_MONTH="6 monthly",t.ANNUALLY="Annually",t.EVERY_THREE_YEARS="Every 3 years",t.EVERY_FIVE_YEARS="Every 5 years",t.EVERY_TEN_YEARS="Every 10 years",t),n=((a={}).ACTIVE="active",a.INACTIVE="inactive",a);e.s(["D",()=>r,"N",()=>n],2261);let i=[{label:"Active",value:n.ACTIVE},{label:"Inactive",value:n.INACTIVE}],o=[{label:r.WEEKLY,value:r.WEEKLY},{label:r.MONTHLY,value:r.MONTHLY},{label:r.QUARTERLY,value:r.QUARTERLY},{label:r.EVERY_SIX_MONTH,value:r.EVERY_SIX_MONTH},{label:r.ANNUALLY,value:r.ANNUALLY},{label:r.EVERY_THREE_YEARS,value:r.EVERY_THREE_YEARS},{label:r.EVERY_FIVE_YEARS,value:r.EVERY_FIVE_YEARS},{label:r.EVERY_TEN_YEARS,value:r.EVERY_TEN_YEARS}];e.s(["X",0,o,"d",0,{active:"success",inactive:"danger"},"G",0,i],694508)},911383,e=>{"use strict";var t=e.i(220303);let a=async function(e,a){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=await t.R.fetchQuery(e,{method:"POST",body:a,...r});if("string"!=typeof n?.url||!n.url||"string"!=typeof n.key||!n.key)throw Error("The server did not return a PDF");return n};e.s(["G",0,e=>{let{refused:t=[],unavailable:a=[]}=e;return t.length>0||a.length>0},"g",0,a])},995197,e=>{"use strict";var t=e.i(391398),a=e.i(280445),r=e.i(738251);let n={},i={},o=(0,a.f)(r.f)(()=>({"& .MuiTabs-root":{}}));e.s(["f",0,e=>{let{children:a,value:s,index:l,boxProps:u=n,boxSx:d=i,...c}=e;return(0,t.jsx)(o,{role:"tabpanel",hidden:s!==l,id:`simple-tabpanel-${l}`,"aria-labelledby":`simple-tab-${l}`,...c,children:s===l&&(0,t.jsx)(r.f,{...u,sx:{padding:"25px 0",...d},children:a})})}])},98762,e=>{"use strict";var t=e.i(191788),a=e.i(949125),r=e.i(974261),n=e.i(491230);let i=(e,t)=>{let{item:a,order:r}=e;return(0,n.f)(a.replace(/ORDER/i,r))||{[a]:t?{[t]:r}:r}};e.s(["v",0,i,"Y",0,e=>{let{filters:n,newFilters:o,initialSort:s}=e,l=(0,t.useRef)(void 0),[u,d]=(0,t.useState)({}),[c,m]=(0,t.useState)({}),y=s||{item:"createdAt",order:"desc"},p=i({item:l.current?.sort.item||y.item,order:l.current?.sort.order||y.order},y.inneritem);return(0,t.useEffect)(()=>{let e=!(0,a.default)(u,n),t=!(0,a.default)(c,o);if(e&&(d(n),l?.current?.resetPagination()),t&&(m(o),l?.current?.resetPagination()),l?.current?.setSort&&!(e||t)){let e=l.current?.sort?.item&&l.current?.sort?.order?{item:l.current?.sort?.item,order:l.current?.sort?.order}:p;l.current.setSort(e)}},[n,o]),{initialData:{...n,newFilters:o?.length>0?o:void 0,limit:l.current?.pageSize==="Infinity"?null:parseInt(l.current?.pageSize,10)||r.r.paginationSize,offset:(l.current?.currentPage-1||0)*(l.current?.pageSize||r.r.paginationSize),orderBy:p},initialSort:s,ref:l}}])},865568,e=>{"use strict";var t=e.i(159080);let a=t.f`
  query GetTaxonomys(
    $limit: Int
    $offset: Int
    $q: String
    $orderBy: Taxonomy_order_by!
    $status: String = "active"
    $type: String
    $typeGroup: String
    $parentId: Int
    $fetchGroup: Boolean! = true
    $id: Int
    $isGroup: Boolean = false
  ) {
    taxonomy: Taxonomy(
      limit: $limit
      offset: $offset
      where: {
        name: { _ilike: $q }
        status: { _eq: $status }
        type: { _eq: $type }
        parentId: { _eq: $parentId }
        id: { _eq: $id }
        isGroup: { _eq: $isGroup }
      }
      order_by: [$orderBy]
    ) {
      options: Taxonomies(
        where: {
          type: { _eq: $type }
          name: { _ilike: $q }
          id: { _eq: $id }
          status: { _eq: "active" }
        }
        order_by: { name: asc }
      ) {
        value: id
        label: name

        childs: Taxonomies(order_by: { id: asc }, where: { status: { _eq: "active" } }) {
          taxonomyId: id
          name
          type
          meta
          status
        }
      }
      id
      name
      type
      status
      parentId
      createdAt
      meta
      parent: Parent {
        id
        name
        type
      }
      childs: Taxonomies(order_by: { id: asc }, where: { status: { _eq: "active" } }) {
        taxonomyId: id
        name
        type
        meta
        status
      }
      jobs: Taxonomy_Entities_aggregate(
        where: { Taxonomy: { type: { _eq: "jobTags" } }, entity: { _eq: "Job" } }
      ) {
        aggregate {
          count
        }
      }
      FormSubmissions(where: { entity: { _eq: "Taxonomy" } }) {
        id
        entity
        entityId
        form: FormSubmissionsForm {
          name
        }
      }
    }
    meta: Taxonomy_aggregate(
      where: {
        name: { _ilike: $q }
        status: { _eq: $status }
        type: { _eq: $type }
        parentId: { _eq: $parentId }
        id: { _eq: $id }
        isGroup: { _eq: $isGroup }
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
    taxonomyGroup: Taxonomy(where: { isGroup: { _eq: true }, type: { _eq: $typeGroup } })
      @include(if: $fetchGroup) {
      value: id
      text: name
    }
  }
`,r=t.f`
  query GetTaxonomySelectOptions(
    $q: String
    $orderBy: Taxonomy_order_by!
    $status: String = "active"
    $type: String
    $parentId: Int
    $id: Int
    $isGroup: Boolean = false
  ) {
    taxonomy: Taxonomy(
      where: {
        name: { _ilike: $q }
        status: { _eq: $status }
        type: { _eq: $type }
        parentId: { _eq: $parentId }
        id: { _eq: $id }
        isGroup: { _eq: $isGroup }
      }
      order_by: [$orderBy]
    ) {
      options: Taxonomies(
        where: {
          type: { _eq: $type }
          name: { _ilike: $q }
          id: { _eq: $id }
          status: { _eq: "active" }
        }
        order_by: { name: asc }
      ) {
        value: id
        label: name
        childs: Taxonomies(order_by: { id: asc }, where: { status: { _eq: "active" } }) {
          taxonomyId: id
          name
          type
          meta: clientMeta
          status
        }
      }
      id
      name
      meta: clientMeta
      childs: Taxonomies(order_by: { id: asc }, where: { status: { _eq: "active" } }) {
        taxonomyId: id
        name
        type
        meta: clientMeta
        status
      }
    }
  }
`;t.f`
  query GetTaxonomy($id: Int!) {
    taxonomy: Taxonomy_by_pk(id: $id) {
      id
      name
      type
      status
      parentId
      createdAt
      meta
    }
  }
`,t.f`
  query GeTaxonomyWithEntities($type: String!, $entity: String!, $entityId: Int!) {
    questions: Taxonomy(where: { type: { _eq: $type } }) {
      id
      meta
      name
      status
      taxonomy_entity: Taxonomy_Entities(
        where: { entityId: { _eq: $entityId }, entity: { _eq: $entity } }
      ) {
        comments
      }
    }
  }
`,t.f`
  query GetSlasForTemplate($where: SLA_bool_exp, $limit: Int, $offset: Int) {
    slas: SLA(where: $where, order_by: { name: asc }, limit: $limit, offset: $offset) {
      id
      label: name
      subtype
      notes
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
    }
  }
`,e.s(["N",0,a,"g",0,r])},955811,e=>{"use strict";var t=e.i(159080);e.i(865568);let a=t.f`
  query GetTaxonomy($id: Int!) {
    taxonomy: Taxonomy_by_pk(id: $id) {
      id
      name
      type
      status
      parentId
      createdAt
      meta
    }
  }
`,r=t.f`
  query GeTaxonomyWithEntities($type: String!, $entity: String!, $entityId: Int!) {
    questions: Taxonomy(where: { type: { _eq: $type } }) {
      id
      meta: clientMeta
      name
      status
      taxonomy_entity: Taxonomy_Entities(
        where: { entityId: { _eq: $entityId }, entity: { _eq: $entity } }
      ) {
        comments
      }
    }
  }
`;t.f`
  query GetSlasForTemplate($where: SLA_bool_exp, $limit: Int, $offset: Int) {
    slas: SLA(where: $where, order_by: { name: asc }, limit: $limit, offset: $offset) {
      id
      label: name
      subtype
      notes
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
    }
  }
`,e.s(["v",0,a,"o",0,r])},856688,e=>{"use strict";var t=e.i(432171),a=e.i(170582),r=e.i(511667),n=e.i(886143),i=e.i(191788);e.s(["w",0,e=>(e?.Media_Entity.data??[]).flatMap(e=>{let{Medium:{data:t}}=e;return t.filename&&t.type?[{filename:t.filename,type:t.type,caption:t.caption,category:t.category,extension:t.extension,meta:t.meta}]:[]}),"t",0,function(e,o,s,l){let u=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"media",[d,c]=(0,i.useState)(!1),{data:{items:m}={items:[]},loading:y}=(0,t.t)(n.A,{variables:{entity:e,entityId:l,category:u,adminId:o},skip:!l}),[p,{isLoading:f}]=(0,r.f)("/media/delete-media",{queryKey:"deleteMedia",method:"POST"}),g=async function(){let t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"media";try{c(!0);let r=[];for(let n of t)if(!n.mediaId){let t,i=await h(n),l=null;if("image"===n.type){let e=i.key,a=i.data.find(e=>"large"===e.name);t=a?a.relativePath:e,l={original:{relativePath:e},thumbnails:i.data||null}}else t=i.key;r.push({entity:e,Medium:{data:{adminId:o,caption:n?.caption??null,extension:n?.media?.name?.split(".").pop(),userId:s,category:a,filename:t,type:n.type,meta:l??void 0}}})}return{Media_Entity:{data:r}}}finally{c(!1)}},h=async e=>{let t,r=new window.FormData;switch(e.media&&r.append("file",e.media,e.media.name),e.type){case"image":t=a.G;break;case"document":case"audio":t=a.Q;break;default:throw Error(`Unsupported attachment type: ${e.type}`)}let n=window.localStorage.getItem("bearerToken"),i={};n&&(i.Authorization=`Bearer ${n}`);let o=await window.fetch(t,{method:"POST",body:r,headers:i}),s=await o.json();if(!o.ok)throw Error(s?.message||`Upload failed with status ${o.status}`);return s};return{uploadMediaToS3:h,createMediaInput:g,deleteMediaByEntity:e=>p({body:{mediaId:e}}),loadingAddMedia:d,loadingDeleteMedia:f,preloadedMediaLoading:y,preloadedMedia:m?.length?m:[]}}])},290516,e=>{"use strict";var t=e.i(159080);let a=t.f`
  mutation CreateCompliance($data: jsonb!) {
    createCompliance(data: $data) {
      id
      message
    }
  }
`,r=t.f`
  mutation UpdateCompliance($data: jsonb!) {
    updateCompliance(data: $data) {
      message
    }
  }
`;e.s(["R",0,a,"m",0,r])},816037,e=>{"use strict";e.s(["f",0,(e,t)=>{let a={};for(let r of t)r.stateName&&("fileUpload"===r.type&&(a[r.stateName]=e),"repeatableBlock"===r.type&&t.some(e=>void 0!==e.id&&"fileUpload"===e.type&&!!e.stateName&&r.memberIds?.includes(String(e.id)))&&(a[r.stateName]=e));return{entityId:e,entityIdByStateName:a}}])},247297,(e,t,a)=>{"use strict";var r=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=r(e.r(421506)),i=e.r(391398);a.default=(0,n.default)([(0,i.jsx)("path",{d:"m21.41 11.58-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42M13 20.01 4 11V4h7v-.01l9 9z"},"0"),(0,i.jsx)("circle",{cx:"6.5",cy:"6.5",r:"1.5"},"1")],"LocalOfferOutlined")},953116,(e,t,a)=>{"use strict";var r=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=r(e.r(421506)),i=e.r(391398);a.default=(0,n.default)((0,i.jsx)("path",{d:"M4 20h16c1.1 0 2-.9 2-2s-.9-2-2-2H4c-1.1 0-2 .9-2 2s.9 2 2 2m0-3h2v2H4zM2 6c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2s-.9-2-2-2H4c-1.1 0-2 .9-2 2m4 1H4V5h2zm-2 7h16c1.1 0 2-.9 2-2s-.9-2-2-2H4c-1.1 0-2 .9-2 2s.9 2 2 2m0-3h2v2H4z"}),"StorageRounded")},706692,e=>{"use strict";var t=e.i(587369);e.s(["f",()=>t.f])},625106,(e,t,a)=>{t.exports=e.r(689346)(e.r(247663),"DataView")},441298,(e,t,a)=>{t.exports=e.r(689346)(e.r(247663),"Promise")},340682,(e,t,a)=>{t.exports=e.r(689346)(e.r(247663),"Set")},650119,(e,t,a)=>{var r=e.r(933571),n=e.r(729549),i=e.r(630357);function o(e){var t=-1,a=null==e?0:e.length;for(this.__data__=new r;++t<a;)this.add(e[t])}o.prototype.add=o.prototype.push=n,o.prototype.has=i,t.exports=o},278166,(e,t,a)=>{t.exports=e.r(689346)(e.r(247663),"WeakMap")},856408,(e,t,a)=>{t.exports=function(e,t){for(var a=-1,r=null==e?0:e.length,n=0,i=[];++a<r;){var o=e[a];t(o,a,e)&&(i[n++]=o)}return i}},576723,(e,t,a)=>{t.exports=function(e,t){for(var a=-1,r=t.length,n=e.length;++a<r;)e[n+a]=t[a];return e}},297560,(e,t,a)=>{t.exports=function(e,t){for(var a=-1,r=null==e?0:e.length;++a<r;)if(t(e[a],a,e))return!0;return!1}},538916,(e,t,a)=>{var r=e.r(576723),n=e.r(448684);t.exports=function(e,t,a){var i=t(e);return n(e)?i:r(i,a(e))}},190835,(e,t,a)=>{var r=e.r(858056),n=e.r(432836);t.exports=function e(t,a,i,o,s){return t===a||(null!=t&&null!=a&&(n(t)||n(a))?r(t,a,i,o,e,s):t!=t&&a!=a)}},858056,(e,t,a)=>{var r=e.r(698620),n=e.r(536712),i=e.r(317744),o=e.r(804191),s=e.r(268829),l=e.r(448684),u=e.r(613272),d=e.r(75299),c="[object Arguments]",m="[object Array]",y="[object Object]",p=Object.prototype.hasOwnProperty;t.exports=function(e,t,a,f,g,h){var v=l(e),_=l(t),x=v?m:s(e),b=_?m:s(t);x=x==c?y:x,b=b==c?y:b;var $=x==y,E=b==y,T=x==b;if(T&&u(e)){if(!u(t))return!1;v=!0,$=!1}if(T&&!$)return h||(h=new r),v||d(e)?n(e,t,a,f,g,h):i(e,t,x,a,f,g,h);if(!(1&a)){var w=$&&p.call(e,"__wrapped__"),q=E&&p.call(t,"__wrapped__");if(w||q){var I=w?e.value():e,S=q?t.value():t;return h||(h=new r),g(I,S,a,f,h)}}return!!T&&(h||(h=new r),o(e,t,a,f,g,h))}},758629,(e,t,a)=>{var r=e.r(734274),n=e.r(517059),i=Object.prototype.hasOwnProperty;t.exports=function(e){if(!r(e))return n(e);var t=[];for(var a in Object(e))i.call(e,a)&&"constructor"!=a&&t.push(a);return t}},33483,(e,t,a)=>{t.exports=function(e,t){return e.has(t)}},536712,(e,t,a)=>{var r=e.r(650119),n=e.r(297560),i=e.r(33483);t.exports=function(e,t,a,o,s,l){var u=1&a,d=e.length,c=t.length;if(d!=c&&!(u&&c>d))return!1;var m=l.get(e),y=l.get(t);if(m&&y)return m==t&&y==e;var p=-1,f=!0,g=2&a?new r:void 0;for(l.set(e,t),l.set(t,e);++p<d;){var h=e[p],v=t[p];if(o)var _=u?o(v,h,p,t,e,l):o(h,v,p,e,t,l);if(void 0!==_){if(_)continue;f=!1;break}if(g){if(!n(t,function(e,t){if(!i(g,t)&&(h===e||s(h,e,a,o,l)))return g.push(t)})){f=!1;break}}else if(!(h===v||s(h,v,a,o,l))){f=!1;break}}return l.delete(e),l.delete(t),f}},317744,(e,t,a)=>{var r=e.r(889239),n=e.r(84742),i=e.r(198373),o=e.r(536712),s=e.r(692152),l=e.r(231853),u=r?r.prototype:void 0,d=u?u.valueOf:void 0;t.exports=function(e,t,a,r,u,c,m){switch(a){case"[object DataView]":if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)break;e=e.buffer,t=t.buffer;case"[object ArrayBuffer]":if(e.byteLength!=t.byteLength||!c(new n(e),new n(t)))break;return!0;case"[object Boolean]":case"[object Date]":case"[object Number]":return i(+e,+t);case"[object Error]":return e.name==t.name&&e.message==t.message;case"[object RegExp]":case"[object String]":return e==t+"";case"[object Map]":var y=s;case"[object Set]":var p=1&r;if(y||(y=l),e.size!=t.size&&!p)break;var f=m.get(e);if(f)return f==t;r|=2,m.set(e,t);var g=o(y(e),y(t),r,u,c,m);return m.delete(e),g;case"[object Symbol]":if(d)return d.call(e)==d.call(t)}return!1}},804191,(e,t,a)=>{var r=e.r(577256),n=Object.prototype.hasOwnProperty;t.exports=function(e,t,a,i,o,s){var l=1&a,u=r(e),d=u.length;if(d!=r(t).length&&!l)return!1;for(var c=d;c--;){var m=u[c];if(!(l?m in t:n.call(t,m)))return!1}var y=s.get(e),p=s.get(t);if(y&&p)return y==t&&p==e;var f=!0;s.set(e,t),s.set(t,e);for(var g=l;++c<d;){var h=e[m=u[c]],v=t[m];if(i)var _=l?i(v,h,m,t,e,s):i(h,v,m,e,t,s);if(!(void 0===_?h===v||o(h,v,a,i,s):_)){f=!1;break}g||(g="constructor"==m)}if(f&&!g){var x=e.constructor,b=t.constructor;x!=b&&"constructor"in e&&"constructor"in t&&!("function"==typeof x&&x instanceof x&&"function"==typeof b&&b instanceof b)&&(f=!1)}return s.delete(e),s.delete(t),f}},577256,(e,t,a)=>{var r=e.r(538916),n=e.r(40811),i=e.r(622335);t.exports=function(e){return r(e,i,n)}},40811,(e,t,a)=>{var r=e.r(856408),n=e.r(1107),i=Object.prototype.propertyIsEnumerable,o=Object.getOwnPropertySymbols;t.exports=o?function(e){return null==e?[]:r(o(e=Object(e)),function(t){return i.call(e,t)})}:n},268829,(e,t,a)=>{var r=e.r(625106),n=e.r(696138),i=e.r(441298),o=e.r(340682),s=e.r(278166),l=e.r(912904),u=e.r(742186),d="[object Map]",c="[object Promise]",m="[object Set]",y="[object WeakMap]",p="[object DataView]",f=u(r),g=u(n),h=u(i),v=u(o),_=u(s),x=l;(r&&x(new r(new ArrayBuffer(1)))!=p||n&&x(new n)!=d||i&&x(i.resolve())!=c||o&&x(new o)!=m||s&&x(new s)!=y)&&(x=function(e){var t=l(e),a="[object Object]"==t?e.constructor:void 0,r=a?u(a):"";if(r)switch(r){case f:return p;case g:return d;case h:return c;case v:return m;case _:return y}return t}),t.exports=x},692152,(e,t,a)=>{t.exports=function(e){var t=-1,a=Array(e.size);return e.forEach(function(e,r){a[++t]=[r,e]}),a}},517059,(e,t,a)=>{t.exports=e.r(358705)(Object.keys,Object)},729549,(e,t,a)=>{t.exports=function(e){return this.__data__.set(e,"__lodash_hash_undefined__"),this}},630357,(e,t,a)=>{t.exports=function(e){return this.__data__.has(e)}},231853,(e,t,a)=>{t.exports=function(e){var t=-1,a=Array(e.size);return e.forEach(function(e){a[++t]=e}),a}},949125,(e,t,a)=>{var r=e.r(190835);t.exports=function(e,t){return r(e,t)}},622335,(e,t,a)=>{var r=e.r(419188),n=e.r(758629),i=e.r(379858);t.exports=function(e){return i(e)?r(e):n(e)}},1107,(e,t,a)=>{t.exports=function(){return[]}}]);