(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,913758,e=>{"use strict";var t=e.i(159080),i=e.i(987123);let n=t.f`
  query GetEvents($where: Job_bool_exp) {
    events: Job(where: $where) {
      id
      number
      type
      description
      timingEnd
      scheduledAt
      siteVisitStart
      timingStart
      status
      title
      quoteDue
      estimatedDuration
      estimatedDurationUnit
      anyTimeOption
      hourStart
      hourEnd
      shortJobDesc: Taxonomy(
        where: { entity: { _eq: "Job" }, Taxonomy: { type: { _eq: "jobTags" } } }
      ) {
        id
        taxonomyId
        comments
        taxonomy: Taxonomy {
          name
        }
      }
      quoteSummary: Taxonomy(
        where: { entity: { _eq: "Job" }, Taxonomy: { type: { _eq: "quoteSummary" } } }
      ) {
        taxonomy: Taxonomy {
          name
        }
      }
      supplierQuotes: SupplierQuotes(
        where: {
          siteVisitAt: { _is_null: false }
          status: { _neq: "cancelled" }
          type: { _eq: "quote" }
        }
      ) {
        siteVisitAt
        quoteNumber
      }
      location: Location {
        id
        access
        createdAt
        name
        contactUserId
        addresses: Addresses(where: { entity: { _eq: "Location" } }) {
          ...AddressEntityFields
          address: Address {
            ...AddressFields
          }
        }
      }
      supplier: Supplier {
        addresses: Addresses(where: { entity: { _eq: "Account" } }) {
          ...AddressEntityFields
          address: Address {
            ...AddressFields
          }
        }
      }
      supplierUser: SupplierUser {
        id
        fullName
      }
      supplierOffers: SupplierOffers(where: { status: { _neq: "cancelled" } }) {
        id
        accountId
        status
        statusLog
        meta: clientMeta
        heldSupplierUserId
        heldScheduledAt
        heldAt
        heldByUserId
      }
    }
  }
  ${i.a}
  ${i.S}
`,r=t.f`
  query GetCalendarTasks($where: Task_bool_exp!) {
    tasks: Task(where: $where) {
      id
      title
      status
      dueDate
      completion_by_customer
      job: Job {
        number
        type
        quoted
      }
      location: Location {
        name
      }
    }
  }
`,a=t.f`
  query GetCompliancesCalendar(
    $locationId: Int
    $customerId: Int
    $start: date
    $end: date
    $supplierId: Int
  ) {
    compliances: Compliance(
      where: {
        locationId: { _eq: $locationId }
        customerId: { _eq: $customerId }
        supplierId: { _eq: $supplierId }
        expiryDate: { _gte: $start, _lte: $end }
      }
    ) {
      id
      name
      expiryDate
    }
  }
`,s=t.f`
  query GetSupplierOfferByJobAndAccount($jobId: Int!, $accountId: Int!) {
    SupplierOffer(
      where: {
        jobId: { _eq: $jobId }
        accountId: { _eq: $accountId }
        status: { _neq: "cancelled" }
      }
      limit: 1
      order_by: { id: desc }
    ) {
      id
      accountId
      statusLog
    }
  }
`,o=t.f`
  query CheckSupplierUserOverlap(
    $supplierUserId: Int!
    $excludeJobId: Int!
    $start: timestamptz!
    $end: timestamptz!
  ) {
    overlaps: Job(
      where: {
        id: { _neq: $excludeJobId }
        status: { _neq: "canceled" }
        _and: [
          {
            _or: [
              { supplierUserId: { _eq: $supplierUserId } }
              { JobOperatives: { userId: { _eq: $supplierUserId } } }
            ]
          }
          {
            _or: [
              {
                _and: [
                  { scheduledAt: { _is_null: false } }
                  { scheduledAt: { _lt: $end } }
                  { scheduledAt: { _gte: $start } }
                ]
              }
              {
                _and: [
                  { scheduledAt: { _is_null: true } }
                  { timingStart: { _is_null: false } }
                  { timingEnd: { _is_null: false } }
                  { timingStart: { _lt: $end } }
                  { timingEnd: { _gt: $start } }
                ]
              }
            ]
          }
        ]
      }
      limit: 1
    ) {
      id
    }
    heldOffers: SupplierOffer(
      where: {
        status: { _eq: "offered" }
        jobId: { _neq: $excludeJobId }
        heldSupplierUserId: { _eq: $supplierUserId }
        Job: { status: { _neq: "canceled" } }
      }
    ) {
      id
      jobId
      meta: clientMeta
      heldSupplierUserId
      heldScheduledAt
      heldAt
      heldByUserId
    }
  }
`,u=t.f`
  query GetCalendarBlockEvents($userIds: [Int!], $start: timestamptz!, $end: timestamptz!) {
    events: Holiday(
      where: {
        status: { _eq: "active" }
        userId: { _in: $userIds }
        _and: [{ startDate: { _lt: $end } }, { endDate: { _gt: $start } }]
      }
    ) {
      id
      userId
      startDate
      endDate
      notes
      meta
      User {
        id
        fullName
      }
    }
  }
`,l=t.f`
  query CheckUserBlockOverlap($userId: Int!, $start: timestamptz!, $end: timestamptz!) {
    overlaps: Holiday(
      where: {
        status: { _eq: "active" }
        userId: { _eq: $userId }
        _and: [{ startDate: { _lt: $end } }, { endDate: { _gt: $start } }]
      }
      limit: 1
    ) {
      id
    }
  }
`,d=t.f`
  query GetBlockEventDetails($id: Int!) {
    event: Holiday_by_pk(id: $id) {
      id
      notes
      meta
      startDate
      endDate
    }
  }
`,m=t.f`
  query GetJobEventDetails($jobId: Int!) {
    job: Job_by_pk(id: $jobId) {
      access
      costCategory
      description
      quoteDue
      quoteNumber
      id
      number
      meta: clientMeta
      paymentMethod
      reference
      status
      title
      type
      quoted
      sublocation: Sublocation {
        name
      }
      invoices: Invoices(order_by: { createdAt: desc }) {
        id
        invoiceNumber
      }
      admin: Admin {
        id
        name
      }
      service: Service {
        id
        name
      }
      manager: Manager {
        id
        nameFirst
        nameLast
      }
      customer: Customer {
        id
        name
        website
        slas: SLAs(where: { entity: { _eq: "Account" } }) {
          id
          entity
          entityId
          onSite
          onSiteUnit
          jobReport
          jobReportUnit
          completion
          completionUnit
          notes
          inUse
          normalRate
          oohRate
          premiumRate
          minimumInterval
          minimumLength
          slaId
          sla: SLA {
            id
            name
            notes
            normalRate
            oohRate
            premiumRate
            onSite
            onSiteUnit
            jobReport
            jobReportUnit
            completion
            completionUnit
            minimumInterval
            minimumLength
          }
        }
      }
      customerUser: CustomerUser {
        id
        nameFirst
        nameLast
        fullName
        email
        phone
      }
      supplier: Supplier {
        id
        name
        contactUsers: Account_Users(where: { isContact: { _eq: true } }) {
          id
          role
          position
          isContact
          lastSignInAt
          userId
          user: User {
            id
            fullName
            nameFirst
            nameLast
            email
            phone
          }
        }
      }
      supplierUser: SupplierUser {
        id
        fullName
        nameFirst
        nameLast
        email
        phone
      }
      location: Location {
        id
        name
        addresses: Addresses(where: { entity: { _eq: "Location" } }) {
          ...AddressEntityFields
          address: Address {
            ...AddressFields
            country: Country {
              id
              name
            }
          }
        }
        slas: SLAs(where: { entity: { _eq: "Location" } }) {
          id
          entity
          entityId
          onSite
          onSiteUnit
          jobReport
          jobReportUnit
          completion
          completionUnit
          notes
          inUse
          normalRate
          oohRate
          premiumRate
          minimumInterval
          minimumLength
          slaId
          sla: SLA {
            id
            name
            notes
            normalRate
            oohRate
            premiumRate
            onSite
            onSiteUnit
            jobReport
            jobReportUnit
            completion
            completionUnit
            minimumInterval
            minimumLength
          }
        }
      }
      sla: SLA {
        id
        name
        notes
        normalRate
        oohRate
        premiumRate
        onSite
        onSiteUnit
        jobReport
        jobReportUnit
        completion
        completionUnit
        minimumInterval
        minimumLength
      }
      costCategoryTaxonomy: CostCategory {
        id
        name
      }
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        id
        taxonomyId
        comments
        taxonomy: Taxonomy {
          name
        }
      }
      quoteSummary: Taxonomy(
        where: { entity: { _eq: "Job" }, Taxonomy: { type: { _eq: "quoteSummary" } } }
      ) {
        taxonomy: Taxonomy {
          name
        }
      }
      compliance: Compliance {
        id
        name
        complianceCategory: ComplianceCategory {
          id
          name
        }
        parentCompliance: ParentCompliance {
          id
          name
        }
      }
    }
  }
  ${i.a}
  ${i.S}
`,c=t.f`
  query GetComplianceEventDetails($id: Int!) {
    compliance: Compliance_by_pk(id: $id) {
      id
      name
      registeredNumber
      repeat
      status
      expiryDate

      location: Location {
        id
        name
        addresses: Addresses(where: { entity: { _eq: "Location" } }) {
          ...AddressEntityFields
          address: Address {
            ...AddressFields
          }
        }
      }
      sublocation: Sublocation {
        id
        name
      }
      assetCategory: AssetCategory {
        id
        name
      }
      complianceCategory: ComplianceCategory {
        id
        name
      }
      parentCompliance: ParentCompliance {
        id
        name
      }
      assets: Assets(where: { entity: { _eq: "Compliance" } }) {
        id
        entity
        entityId
        assetId
        asset: Asset {
          id
          name
        }
      }
      supplier: Supplier {
        id
        name
        accountUsers: Account_Users(where: { isContact: { _eq: true } }) {
          user: User {
            id
            fullName
          }
        }
      }
      customer: Customer {
        id
        name
        accountUsers: Account_Users(where: { isContact: { _eq: true } }) {
          user: User {
            id
            fullName
          }
        }
      }
    }
  }
  ${i.a}
  ${i.S}
`;e.s(["x",0,o,"d",0,l,"o",0,d,"G",0,u,"E",0,r,"u",0,a,"P",0,c,"m",0,n,"U",0,m,"b",0,s])},173188,e=>{"use strict";var t=e.i(362537);e.s(["f",0,(e,i)=>{if(!i)return null;let n=(0,t.default)(i);if(!n.isValid())return null;let r=Math.max(30,Math.round((e.estimatedDuration||54e5)/6e4)),a=n.clone().add(r,"minutes");return{start:n.toISOString(),end:a.toISOString()}}])},284661,e=>{"use strict";var t=e.i(159080);let i=t.f`
  fragment AccountFields on Account {
    id
    type
    name
    status
    vatId
  }
`;e.s(["f",0,i])},591003,e=>{"use strict";var t=e.i(391398),i=e.i(691567),n=e.i(738251),r=e.i(89029),a=e.i(191788),s=e.i(377198);let o={x:0,y:0},u=()=>{},l=e=>{let{filename:i,initialCoordinates:l=o,color:d="warning",editable:m=!1,showMarker:c=!0,handleChangeCoordinates:p=u}=e,f=(0,a.useRef)(null),h=(0,a.useRef)(null),[g,y]=(0,a.useState)(l),b=(0,s.f)(i);return(0,a.useEffect)(()=>{y(l)},[l]),(0,t.jsx)(n.f,{sx:{position:"relative"},children:b&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.f,{ref:h,component:"img",src:b,sx:{width:"100%"},onClick:e=>{if(!m)return;let{clientHeight:t,clientWidth:i}=f.current,{clientHeight:n,clientWidth:r}=h.current,a={x:(e.nativeEvent.offsetX-i/2)*100/r,y:(e.nativeEvent.offsetY-t)*100/n};y(a),p(a)}}),c&&(0,t.jsx)(r.default,{ref:f,color:d,sx:{position:"absolute",width:"8%",height:"auto",top:`${g.y}%`,left:`${g.x}%`}})]})})};l.propTypes={filename:i.default.string.isRequired,initialCoordinates:i.default.shape({x:i.default.number.isRequired,y:i.default.number.isRequired}),color:i.default.string,editable:i.default.bool,showMarker:i.default.bool,handleChangeCoordinates:i.default.func},e.s(["f",0,l])},353069,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetSuppliersForAssign($jobId: Int!) {
    data: getSuppliersForAssign(jobId: $jobId) {
      job
      customerRates
      suppliers
      hasArea
      hasActiveOffer
    }
  }
`,n=t.f`
  mutation AcceptJob($object: AcceptJobOfferInput!) {
    acceptJobOffer(acceptOfferInput: $object) {
      data
      success
    }
  }
`;e.s(["J",0,n,"z",0,i])},648065,e=>{"use strict";e.s(["f",0,e=>{let t=null,i=[...e||[]].sort((e,t)=>Number(e.id)-Number(t.id));for(let e=i.length-1;e>=0;e--){let n=i[e]?.status;if(n&&["onHold","resumed","paused","continued","onMyWayPaused","onMyWayResumed"].includes(n)){t=n;break}}return t}])},44165,e=>{"use strict";e.s(["$",0,(e,t)=>{let i=t?.slice()?.sort((e,t)=>t.id-e.id);return i?.find(t=>t.status===`${e}ThresholdApproval`)},"B",0,(e,t)=>{let i=t?.slice()?.sort((e,t)=>t.id-e.id);if(Array.isArray(e)){let t;return e.forEach(e=>{t=i?.find(t=>t.status===`${e}ThresholdApproved`)||t}),t}return i?.find(t=>t.status===`${e}ThresholdApproved`)},"n",0,(e,t)=>{let i=t?.slice()?.sort((e,t)=>t.id-e.id);return i?.find(t=>t.status===`${e}ThresholdRejected`)},"t",0,(e,t,i)=>{let n=t?.slice()?.sort((e,t)=>t.id-e.id);return n?.find(t=>t.status===`${e}QuoteThresholdApproval`&&i===t.quoteId)},"D",0,(e,t,i)=>{let n=t?.slice()?.sort((e,t)=>t.id-e.id);return n?.find(t=>t.status===`${e}QuoteThresholdApproved`&&i===t.quoteId)},"k",0,(e,t,i)=>{let n=t?.slice()?.sort((e,t)=>t.id-e.id);return n?.find(t=>t.status===`${e}QuoteThresholdRejected`&&i===t.quoteId)}])},892904,e=>{"use strict";var t=e.i(159080);let i=t.f`
  fragment JobFields on Job {
    access
    issueReportedDescription
    adminId
    costCategory
    createdAt
    description
    id
    reference
    scheduledAt
    status
    timing
    timingEnd
    timingNormalHours
    timingStart
    title
    type
    siteVisitStart
    siteVisitEnd
    siteVisitWeekends
    number
    quoted
    timingStatus
    statusData
    correctDuration
    correctStart
    correctEnd
    onSiteTimingEnd
    jobReportTimingEnd
    quoteReturnedTimingEnd
  }
`,n=t.f`
  fragment JobQuoteFields on Job {
    quoted
    quoteNumber
    quoteDue
    quoteDueSupplier
  }
`,r=t.f`
  fragment JobAdminFinanceFields on Job {
    meta
    pricing
    supplierPricing
    supplierLabourAmount
    supplierMaterialsAmount
    amount
    quoteCharge
  }
`,a=t.f`
  fragment JobCustomerFinanceFields on Job {
    meta: clientMeta
    pricing
    amount
    quoteCharge
  }
`,s=t.f`
  fragment JobSupplierFinanceFields on Job {
    meta: clientMeta
    supplierPricing
    supplierLabourAmount
    supplierMaterialsAmount
  }
`,o=t.f`
  fragment JobAdminFields on Job {
    supplierId
    supplierUserId
  }
`,u=t.f`
  fragment JobSupplierFields on Job {
    supplierId
    supplierUserId
  }
`;e.s(["O",0,o,"U",0,r,"H",0,a,"r",0,i,"Z",0,n,"q",0,u,"C",0,s])},148648,e=>{"use strict";let t=function(e){let t=!(arguments.length>1)||void 0===arguments[1]||arguments[1];if(0===e.length)return t?"Complete the required custom fields before submitting.":"Some required custom fields are not completed.";let i=e.length>1?"s":"",n=e.join("; ");return t?`Complete the required custom field${i}: ${n}.`:`Required custom field${i} not completed: ${n}.`},i=e=>`Correct the custom field${e.length>1?"s":""}: ${e.join("; ")}.`;e.s(["f",0,"Custom fields are still loading — please try again in a moment.","r",0,function(e){let n=!(arguments.length>1)||void 0===arguments[1]||arguments[1],{missingRequiredFieldNames:r,invalidFieldNames:a}=e;if(0===a.length)return t(r,n);let s=i(a);return r.length>0?`${t(r,n)} ${s}`:s},"A",0,i])},364797,e=>{"use strict";var t=e.i(191788),i=e.i(432171),n=e.i(195952),r=e.i(594301);e.s(["f",0,e=>{let{locationId:a,sublocationId:s,assetIds:o=[],selectedMap:u}=e,{user:l}=(0,r.f)(),{data:{items:d}={items:[]}}=(0,i.t)(n.J,{variables:{adminId:l.adminId,entityId:a,entity:"Location",category:"locationFloorplan",type:"image"},skip:!a}),{data:{items:m}={items:[]}}=(0,i.t)(n.J,{variables:{adminId:l.adminId,entityId:s,entity:"Sublocation",category:"sublocationFloorplan",type:"image"},skip:!s}),{data:{assets:c}={assets:[]}}=(0,i.t)(n.q,{variables:{ids:o},skip:!o.length}),p=(0,t.useMemo)(()=>"location"===u?d:"sublocation"===u?m:[],[u,d,m]),f=(0,t.useMemo)(()=>p?.[0]?.item?.filename,[p]);return{locationItems:d,sublocationItems:m,assetsMetaData:c,selectedItems:p,imageName:f,hasMap:!!f,filename:f}}])},127342,e=>{"use strict";var t=e.i(191788),i=e.i(511667),n=e.i(21557);e.s(["f",0,e=>{let r=(0,n.f)(),[a,{isLoading:s}]=(0,i.f)("/job/supplier-offers/:offerId/hold-time",{queryKey:"hold-supplier-offer-time",method:"POST",onError:e=>{r.show({severity:"error",content:e.message||"Unable to hold supplier offer time"})}});return{holdSupplierOfferTime:(0,t.useCallback)(async t=>{if(Number.isFinite(e))return a({body:t,pathParams:{offerId:e}})},[a,e]),isLoading:s}}])},315560,e=>{"use strict";var t=e.i(159080);let i=t.f`
  fragment JobOperativesFields on Job {
    jobOperatives: JobOperatives(order_by: { id: asc }) {
      userId
      user: User {
        id
        fullName
      }
    }
  }
`,n=t.f`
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
`;e.s(["Q",0,n,"P",0,i])},809621,e=>{"use strict";let t=e=>e instanceof Date?e.toISOString():e,i=e=>{if(null==e)return null;let t=e;if("string"==typeof e)try{t=JSON.parse(e)}catch{return null}if("object"!=typeof t||null===t)return null;let i=t.timeHold;if(!i?.scheduledAt)return null;let n=Number(i.supplierUserId);return Number.isFinite(n)?{...i,supplierUserId:n}:null};e.s(["f",0,e=>{if(null==e)return null;if("object"==typeof e&&!Array.isArray(e)&&("heldScheduledAt"in e||"heldSupplierUserId"in e)){if(null!=e.heldScheduledAt&&null!=e.heldSupplierUserId){let i=Number(e.heldSupplierUserId);if(Number.isFinite(i))return{scheduledAt:t(e.heldScheduledAt),supplierUserId:i,heldAt:null!=e.heldAt?t(e.heldAt):"",heldByUserId:null!=e.heldByUserId?Number(e.heldByUserId):0}}return i(e.meta)}return i(e)}])},58945,e=>{"use strict";let t=[],i=[],n=e=>e.supplierUserId??e.supplierUser?.id,r=e=>{if(!e?.jobOperatives?.length)return i;let t=n(e),r=e.jobOperatives.map(e=>({id:e.userId,name:e.user?.fullName})).filter(e=>e.id!==t);return r.length?r:i};e.s(["Z",0,i,"P",0,[],"v",0,"Warning: This work order has multiple engineers attached. Please adjust the finances accordingly before invoicing.","G",0,e=>e.map(e=>e.name||`User #${e.id}`).join(", "),"a",0,r,"F",0,n,"T",0,function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:r(e);return!!n(e)&&t.length>0},"K",0,(e,i,n)=>!Number.isFinite(i)||e.some(e=>e.value===i)?e:[{value:i,label:((e,i)=>{if(i.supplierUser?.id===e&&i.supplierUser.fullName)return i.supplierUser.fullName;let n=(i.jobOperatives??t).find(t=>t.userId===e);return n?.user?.fullName||`Operative #${e}`})(i,n)},...e]])},942446,e=>{"use strict";e.s(["f",0,(e,t)=>{if(Array.isArray(t)){let i=null;return t.forEach(t=>{let n=e?.timings?.find(e=>e.status===t);i=n?.createdAt||i}),i}let i=e?.timings?.find(e=>e.status===t);return i?.createdAt||null}])},199525,e=>{"use strict";e.s(["f",0,(e,t)=>{if(Array.isArray(t)){let i=null;return t.forEach(t=>{let n=e?.timings?.find(e=>e.status===t);i=n?.user?.fullName||i}),i}let i=e?.timings?.find(e=>e.status===t);return i?.user?.fullName||null}])},717803,e=>{"use strict";var t=e.i(986351);e.s(["f",()=>t.f])},409021,(e,t,i)=>{!function(i,n){if("function"==typeof define&&define.amd){let t;void 0!==(t=n(e.r(362537)))&&e.v(t)}else if(1)try{t.exports=n(e.r(362537))}catch(e){t.exports=n}i&&(i.momentDurationFormatSetup=i.moment?n(i.moment):n)}(e.e,function(e){var t=!1,i=!1,n=!1,r=!1,a="escape years months weeks days hours minutes seconds milliseconds general".split(" "),s=[{type:"seconds",targets:[{type:"minutes",value:60},{type:"hours",value:3600},{type:"days",value:86400},{type:"weeks",value:604800},{type:"months",value:2678400},{type:"years",value:31536e3}]},{type:"minutes",targets:[{type:"hours",value:60},{type:"days",value:1440},{type:"weeks",value:10080},{type:"months",value:44640},{type:"years",value:525600}]},{type:"hours",targets:[{type:"days",value:24},{type:"weeks",value:168},{type:"months",value:744},{type:"years",value:8760}]},{type:"days",targets:[{type:"weeks",value:7},{type:"months",value:31},{type:"years",value:365}]},{type:"months",targets:[{type:"years",value:12}]}];function o(e,t){return!(t.length>e.length)&&-1!==e.indexOf(t)}function u(e){for(var t="";e;)t+="0",e-=1;return t}function l(e,t){var i=e+"+"+y(A(t).sort(),function(e){return e+":"+t[e]}).join(",");return l.cache[i]||(l.cache[i]=Intl.NumberFormat(e,t)),l.cache[i]}function d(e,t,a){var s,o,m,c,p,f=t.useToLocaleString,h=t.useGrouping,g=h&&t.grouping.slice(),y=t.maximumSignificantDigits,b=t.minimumIntegerDigits||1,v=t.fractionDigits||0,S=t.groupingSeparator,_=t.decimalSeparator;if(f&&a){var I={minimumIntegerDigits:b,useGrouping:h};if(v&&(I.maximumFractionDigits=v,I.minimumFractionDigits=v),y&&e>0&&(I.maximumSignificantDigits=y),n){if(!r){var A=w({},t);A.useGrouping=!1,A.decimalSeparator=".",e=parseFloat(d(e,A),10)}return l(a,I).format(e)}if(!i){var A=w({},t);A.useGrouping=!1,A.decimalSeparator=".",e=parseFloat(d(e,A),10)}return e.toLocaleString(a,I)}var $=(s=y?e.toPrecision(y+1):e.toFixed(v+1)).split("e");c=$[1]||"",m=($=$[0].split("."))[1]||"";var x=(o=$[0]||"").length,q=m.length,U=x+q,D=o+m;(y&&U===y+1||!y&&q===v+1)&&((D=function(e){for(var t=e.split("").reverse(),i=0,n=!0;n&&i<t.length;)i?"9"===t[i]?t[i]="0":(t[i]=(parseInt(t[i],10)+1).toString(),n=!1):(5>parseInt(t[i],10)&&(n=!1),t[i]="0"),i+=1;return n&&t.push("1"),t.reverse().join("")}(D)).length===U+1&&(x+=1),q&&(D=D.slice(0,-1)),o=D.slice(0,x),m=D.slice(x)),y&&(m=m.replace(/0*$/,""));var V=parseInt(c,10);V>0?m.length<=V?(m+=u(V-m.length),o+=m,m=""):(o+=m.slice(0,V),m=m.slice(V)):V<0&&(m=u(Math.abs(V)-o.length)+o+m,o="0"),!y&&((m=m.slice(0,v)).length<v&&(m+=u(v-m.length)),o.length<b&&(o=u(b-o.length)+o));var j="";if(h)for($=o;$.length;)g.length&&(p=g.shift()),j&&(j=S+j),j=$.slice(-p)+j,$=$.slice(0,-p);else j=o;return m&&(j=j+_+m),j}function m(e,t){return e.label.length>t.label.length?-1:+(e.label.length<t.label.length)}l.cache={};var c={durationLabelsStandard:{S:"millisecond",SS:"milliseconds",s:"second",ss:"seconds",m:"minute",mm:"minutes",h:"hour",hh:"hours",d:"day",dd:"days",w:"week",ww:"weeks",M:"month",MM:"months",y:"year",yy:"years"},durationLabelsShort:{S:"msec",SS:"msecs",s:"sec",ss:"secs",m:"min",mm:"mins",h:"hr",hh:"hrs",d:"dy",dd:"dys",w:"wk",ww:"wks",M:"mo",MM:"mos",y:"yr",yy:"yrs"},durationTimeTemplates:{HMS:"h:mm:ss",HM:"h:mm",MS:"m:ss"},durationLabelTypes:[{type:"standard",string:"__"},{type:"short",string:"_"}],durationPluralKey:function(e,t,i){return 1===t&&null===i?e:e+e}};function p(e){return"[object Array]"===Object.prototype.toString.call(e)}function f(e){return"[object Object]"===Object.prototype.toString.call(e)}function h(e,t){var i,n=0,r=e&&e.length||0;for("function"!=typeof t&&(i=t,t=function(e){return e===i});n<r;){if(t(e[n]))return e[n];n+=1}}function g(e,t){var i=0,n=e.length;if(e&&n)for(;i<n;){if(!1===t(e[i],i))return;i+=1}}function y(e,t){var i=0,n=e.length,r=[];if(!e||!n)return r;for(;i<n;)r[i]=t(e[i],i),i+=1;return r}function b(e,t){return y(e,function(e){return e[t]})}function v(e){var t=[];return g(e,function(e){e&&t.push(e)}),t}function S(e){var t=[];return g(e,function(e){h(t,e)||t.push(e)}),t}function _(e,t){var i=[];return g(e,function(e){g(t,function(t){e===t&&i.push(e)})}),S(i)}function I(e,t){var i=[];return g(e,function(n,r){if(!t(n))return i=e.slice(r),!1}),i}function w(e,t){for(var i in t)t.hasOwnProperty(i)&&(e[i]=t[i]);return e}function A(e){var t=[];for(var i in e)e.hasOwnProperty(i)&&t.push(i);return t}function $(e,t){var i=0,n=e.length;if(!e||!n)return!1;for(;i<n;){if(!0===t(e[i],i))return!0;i+=1}return!1}function x(e){return"3.6"===e(3.55,"en",{useGrouping:!1,minimumIntegerDigits:1,minimumFractionDigits:1,maximumFractionDigits:1})}function q(e){var t=!0;return!!(t=(t=(t="1"===e(1,"en",{minimumIntegerDigits:1}))&&"01"===e(1,"en",{minimumIntegerDigits:2}))&&"001"===e(1,"en",{minimumIntegerDigits:3}))&&!!(t=(t=(t=(t=t&&"100"===e(99.99,"en",{maximumFractionDigits:0,minimumFractionDigits:0}))&&"100.0"===e(99.99,"en",{maximumFractionDigits:1,minimumFractionDigits:1}))&&"99.99"===e(99.99,"en",{maximumFractionDigits:2,minimumFractionDigits:2}))&&"99.990"===e(99.99,"en",{maximumFractionDigits:3,minimumFractionDigits:3}))&&!!(t=(t=(t=(t=(t=t&&"100"===e(99.99,"en",{maximumSignificantDigits:1}))&&"100"===e(99.99,"en",{maximumSignificantDigits:2}))&&"100"===e(99.99,"en",{maximumSignificantDigits:3}))&&"99.99"===e(99.99,"en",{maximumSignificantDigits:4}))&&"99.99"===e(99.99,"en",{maximumSignificantDigits:5}))&&!!(t=(t=t&&"1,000"===e(1e3,"en",{useGrouping:!0}))&&"1000"===e(1e3,"en",{useGrouping:!1}))}function U(){var e,t,i=[].slice.call(arguments),n={};if(g(i,function(e,i){if(!i){if(!p(e))throw"Expected array as the first argument to durationsFormat.";t=e}if("string"==typeof e||"function"==typeof e){n.template=e;return}if("number"==typeof e){n.precision=e;return}f(e)&&w(n,e)}),!t||!t.length)return[];n.returnMomentTypes=!0;var r=y(t,function(e){return e.format(n)}),s=_(a,S(b((e=[],g(r,function(t){e=e.concat(t)}),e),"type"))),o=n.largest;return o&&(s=s.slice(0,o)),n.returnMomentTypes=!1,n.outputTypes=s,y(t,function(e){return e.format(n)})}function D(){var i,r=[].slice.call(arguments),u=w({},this.format.defaults),l=this.asMilliseconds(),x=this.asMonths();"function"==typeof this.isValid&&!1===this.isValid()&&(l=0,x=0);var q=l<0,U=e.duration(Math.abs(l),"milliseconds"),D=e.duration(Math.abs(x),"months");g(r,function(e){if("string"==typeof e||"function"==typeof e){u.template=e;return}if("number"==typeof e){u.precision=e;return}f(e)&&w(u,e)});var V={years:"y",months:"M",weeks:"w",days:"d",hours:"h",minutes:"m",seconds:"s",milliseconds:"S"},j={escape:/\[(.+?)\]/,years:/\*?[Yy]+/,months:/\*?M+/,weeks:/\*?[Ww]+/,days:/\*?[Dd]+/,hours:/\*?[Hh]+/,minutes:/\*?m+/,seconds:/\*?s+/,milliseconds:/\*?S+/,general:/.+?/};u.types=a;var T=function(e){return h(a,function(t){return j[t].test(e)})},F=RegExp(y(a,function(e){return j[e].source}).join("|"),"g");u.duration=this;var L="function"==typeof u.template?u.template.apply(u):u.template,C=u.outputTypes,M=u.returnMomentTypes,k=u.largest,J=[];!C&&(p(u.stopTrim)&&(u.stopTrim=u.stopTrim.join("")),u.stopTrim&&g(u.stopTrim.match(F),function(e){var t=T(e);"escape"!==t&&"general"!==t&&J.push(t)}));var R=e.localeData();R||(R={}),g(A(c),function(e){if("function"==typeof c[e]){R[e]||(R[e]=c[e]);return}R["_"+e]||(R["_"+e]=c[e])}),g(A(R._durationTimeTemplates),function(e){L=L.replace("_"+e+"_",R._durationTimeTemplates[e])});var O=u.userLocale||e.locale(),N=u.useLeftUnits,E=u.usePlural,G=u.precision,P=u.forceLength,H=u.useGrouping,B=u.trunc,z=u.useSignificantDigits&&G>0,Q=z?u.precision:0,W=Q,K=u.minValue,Y=!1,Z=u.maxValue,X=!1,ee=u.useToLocaleString,et=u.groupingSeparator,ei=u.decimalSeparator,en=u.grouping;ee=ee&&(t||n);var er=u.trim;p(er)&&(er=er.join(" ")),null===er&&(k||Z||z)&&(er="all"),(null===er||!0===er||"left"===er||"right"===er)&&(er="large"),!1===er&&(er="");var ea=function(e){return e.test(er)},es=/both/,eo=/^all|[^sm]all/,eu=k>0||$([/large/,es,eo],ea),el=$([/small/,es,eo],ea),ed=$([/mid/,eo],ea),em=$([/final/,eo],ea),ec=y(L.match(F),function(e,t){var i=T(e);return"*"===e.slice(0,1)&&(e=e.slice(1),"escape"!==i&&"general"!==i&&J.push(i)),{index:t,length:e.length,text:"",token:"escape"===i?e.replace(j.escape,"$1"):e,type:"escape"===i||"general"===i?null:i}}),ep={index:0,length:0,token:"",text:"",type:null},ef=[];N&&ec.reverse(),g(ec,function(e){if(e.type){(ep.type||ep.text)&&ef.push(ep),ep=e;return}N?ep.text=e.token+ep.text:ep.text+=e.token}),(ep.type||ep.text)&&ef.push(ep),N&&ef.reverse();var eh=_(a,S(v(b(ef,"type"))));if(!eh.length)return b(ef,"text").join("");eh=y(eh,function(e,t){var i,n=t+1===eh.length,r=!t,a=Math.floor(i="years"===e||"months"===e?D.as(e):U.as(e)),s=i-a,o=h(ef,function(t){return e===t.type});return r&&Z&&i>Z&&(X=!0),n&&K&&Math.abs(u.duration.as(e))<K&&(Y=!0),r&&null===P&&o.length>1&&(P=!0),U.subtract(a,e),D.subtract(a,e),{rawValue:i,wholeValue:a,decimalValue:n?s:0,isSmallest:n,isLargest:r,type:e,tokenLength:o.length}});var eg=B?Math.floor:Math.round,ey=function(e,t){var i=Math.pow(10,t);return eg(e*i)/i},eb=!1,ev=!1,eS=function(e,t){var i={useGrouping:H,groupingSeparator:et,decimalSeparator:ei,grouping:en,useToLocaleString:ee};return z&&(Q<=0?(e.rawValue=0,e.wholeValue=0,e.decimalValue=0):(i.maximumSignificantDigits=Q,e.significantDigits=Q)),X&&!ev&&(e.isLargest?e.wholeValue=Z:e.wholeValue=0,e.decimalValue=0),Y&&!ev&&(e.isSmallest?e.wholeValue=K:e.wholeValue=0,e.decimalValue=0),e.isSmallest||e.significantDigits&&e.significantDigits-e.wholeValue.toString().length<=0?G<0?e.value=ey(e.wholeValue,G):0===G?e.value=eg(e.wholeValue+e.decimalValue):z?(B?e.value=ey(e.rawValue,Q-e.wholeValue.toString().length):e.value=e.rawValue,e.wholeValue&&(Q-=e.wholeValue.toString().length)):(i.fractionDigits=G,B?e.value=e.wholeValue+ey(e.decimalValue,G):e.value=e.wholeValue+e.decimalValue):z&&e.wholeValue?(e.value=Math.round(ey(e.wholeValue,e.significantDigits-e.wholeValue.toString().length)),Q-=e.wholeValue.toString().length):e.value=e.wholeValue,e.tokenLength>1&&(P||eb)&&(i.minimumIntegerDigits=e.tokenLength,ev&&i.maximumSignificantDigits<e.tokenLength&&delete i.maximumSignificantDigits),!eb&&(e.value>0||""===er||h(J,e.type)||h(C,e.type))&&(eb=!0),e.formattedValue=d(e.value,i,O),i.useGrouping=!1,i.decimalSeparator=".",e.formattedValueEn=d(e.value,i,"en"),2===e.tokenLength&&"milliseconds"===e.type&&(e.formattedValueMS=d(e.value,{minimumIntegerDigits:3,useGrouping:!1},"en").slice(0,2)),e};if((eh=v(eh=y(eh,eS))).length>1){var e_=function(e){return h(eh,function(t){return t.type===e})};g(s,function(e){var t=e_(e.type);t&&g(e.targets,function(e){var i=e_(e.type);i&&parseInt(t.formattedValueEn,10)===e.value&&(t.rawValue=0,t.wholeValue=0,t.decimalValue=0,i.rawValue+=1,i.wholeValue+=1,i.decimalValue=0,i.formattedValueEn=i.wholeValue.toString(),ev=!0)})})}return(ev&&(eb=!1,Q=W,eh=v(eh=y(eh,eS))),C&&!(X&&!u.trim))?eh=v(eh=y(eh,function(e){return h(C,function(t){return e.type===t})?e:null})):(eu&&(eh=I(eh,function(e){return!e.isSmallest&&!e.wholeValue&&!h(J,e.type)})),k&&eh.length&&(eh=eh.slice(0,k)),el&&eh.length>1&&(i=eh,eh=I(i.slice().reverse(),function(e){return!e.wholeValue&&!h(J,e.type)&&!e.isLargest}).reverse()),ed&&(eh=v(eh=y(eh,function(e,t){return t>0&&t<eh.length-1&&!e.wholeValue?null:e}))),!em||1!==eh.length||eh[0].wholeValue||!B&&eh[0].isSmallest&&eh[0].rawValue<K||(eh=[])),M?eh:(g(ef,function(e){var t=V[e.type],i=h(eh,function(t){return t.type===e.type});if(t&&i){var n,r,a=i.formattedValueEn.split(".");a[0]=parseInt(a[0],10),a[1]?a[1]=parseFloat("0."+a[1],10):a[1]=null;var s=R.durationPluralKey(t,a[0],a[1]),u=(r=[],g(A(n=R),function(e){if("_durationLabels"===e.slice(0,15)){var i=e.slice(15).toLowerCase();g(A(n[e]),function(a){a.slice(0,1)===t&&r.push({type:i,key:a,label:n[e][a]})})}}),r),l=!1,d={};g(R._durationLabelTypes,function(t){var i=h(u,function(e){return e.type===t.type&&e.key===s});i&&(d[i.type]=i.label,o(e.text,t.string)&&(e.text=e.text.replace(t.string,i.label),l=!0))}),E&&!l&&(u.sort(m),g(u,function(t){return d[t.type]===t.label?!o(e.text,t.label)&&void 0:o(e.text,t.label)?(e.text=e.text.replace(t.label,d[t.type]),!1):void 0}))}}),(ef=y(ef,function(e){if(!e.type)return e.text;var t=h(eh,function(t){return t.type===e.type});if(!t)return"";var i="";return N&&(i+=e.text),(q&&X||!q&&Y)&&(i+="< ",X=!1,Y=!1),(q&&Y||!q&&X)&&(i+="> ",X=!1,Y=!1),q&&(t.value>0||""===er||h(J,t.type)||h(C,t.type))&&(i+="-",q=!1),"milliseconds"===e.type&&t.formattedValueMS?i+=t.formattedValueMS:i+=t.formattedValue,N||(i+=e.text),i})).join("").replace(/(,| |:|\.)*$/,"").replace(/^(,| |:|\.)*/,""))}function V(){var e=this.duration,t=function(t){return e._data[t]},i=h(this.types,t),n=function(e,t){for(var i=e.length;i-=1;)if(t(e[i]))return e[i]}(this.types,t);switch(i){case"milliseconds":return"S __";case"seconds":case"minutes":return"*_MS_";case"hours":return"_HMS_";case"days":if(i===n)return"d __";case"weeks":if(i===n)return"w __";return null===this.trim&&(this.trim="both"),"w __, d __, h __";case"months":if(i===n)return"M __";case"years":if(i===n)return"y __";return null===this.trim&&(this.trim="both"),"y __, M __, d __";default:return null===this.trim&&(this.trim="both"),"y __, d __, h __, m __, s __"}}function j(e){if(!e)throw"Moment Duration Format init cannot find moment instance.";e.duration.format=U,e.duration.fn.format=D,e.duration.fn.format.defaults={trim:null,stopTrim:null,largest:null,maxValue:null,minValue:null,precision:0,trunc:!1,forceLength:null,userLocale:null,usePlural:!0,useLeftUnits:!1,useGrouping:!0,useSignificantDigits:!1,template:V,useToLocaleString:!0,groupingSeparator:",",decimalSeparator:".",grouping:[3]},e.updateLocale("en",c)}var T=function(e,t,i){return e.toLocaleString(t,i)};i=(t=function(){try{0..toLocaleString("i")}catch(e){return"RangeError"===e.name}return!1}()&&q(T))&&x(T);var F=function(e,t,i){if("u">typeof window&&window&&window.Intl&&window.Intl.NumberFormat)return window.Intl.NumberFormat(t,i).format(e)};return r=(n=q(F))&&x(F),j(e),j})}]);