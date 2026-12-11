(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,482384,e=>{"use strict";var t=e.i(391398),i=e.i(974261),r=e.i(191788);class n{apiKey=i.e.map||"";channel;center;client;format;language;location;maptype;markers;paths;region;rootURL;scale;signature;size;style;visible;zoom;constructor({center:e,channel:t,client:i,format:r="png",language:n,location:s="",maptype:a="roadmap",markers:o=[],paths:d=[],region:l,rootURL:c="https://maps.googleapis.com/maps/api/staticmap",scale:u=1,signature:m,size:p="400x400",style:h,visible:f,zoom:y=15}){this.channel=t,this.center=e,this.client=i,this.format=r,this.language=n,this.location=s,this.maptype=a,this.markers=o,this.paths=d,this.region=l,this.rootURL=c,this.scale=u,this.signature=m,this.size=p,this.style=h,this.visible=f,this.zoom=y}urlBuilder(e,t,i){return t?"object"==typeof t?`${e}${i}${JSON.stringify(t)}`:`${e}${i}${t}`:null}renderBaseMap(){let e=[];e.push(this.urlBuilder("key",this.apiKey,"=")),e.push(this.urlBuilder("center",this.center,"=")),e.push(this.urlBuilder("channel",this.channel,"=")),e.push(this.urlBuilder("client",this.client,"=")),e.push(this.urlBuilder("format",this.format,"=")),e.push(this.urlBuilder("language",this.language,"=")),e.push(this.urlBuilder("maptype",this.maptype,"=")),e.push(this.urlBuilder("region",this.region,"=")),e.push(this.urlBuilder("scale",this.scale,"=")),e.push(this.urlBuilder("signature",this.signature,"=")),e.push(this.urlBuilder("size",this.size,"=")),e.push(this.urlBuilder("style",this.style,"=")),e.push(this.urlBuilder("visible",this.visible,"=")),e.push(this.urlBuilder("zoom",this.zoom,"="));let t=e.filter(e=>e).join("&");return`${this.rootURL}?${t}`}locationBuilder(e){let t=[];if(Array.isArray(e)){let i=e.map(e=>this.locationBuilder(e));t.push(...i)}return("string"==typeof e||"number"==typeof e)&&t.push(encodeURI(String(e))),"object"==typeof e&&"lat"in e&&"lng"in e&&t.push(`${e.lat},${e.lng}`),t.join("%7C")}renderPath(e){let t=[];if(e.circle){var i;let r=(i=e.circle.latitude,function(e,t,i){let r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:8,n=Math.PI,s="",a=e*n/180,o=t*n/180,d=i/1e3/6371;for(let e=0;e<=360;e+=r){let t=e*n/180,i=Math.asin(Math.sin(a)*Math.cos(d)+Math.cos(a)*Math.sin(d)*Math.cos(t)),r=(o+Math.atan2(Math.sin(t)*Math.sin(d)*Math.cos(a),Math.cos(d)-Math.sin(a)*Math.sin(i)))*180/n;s+=function e(t){let i=[];if(Array.isArray(t)){let r=t.map(t=>e(t));i.push(...r)}return("string"==typeof t||"number"==typeof t)&&i.push(String(t)),"object"==typeof t&&"lat"in t&&"lng"in t&&i.push(`${t.lat},${t.lng}`),i.join("%7C")}(180*i/n+","+r)}return encodeURI(s)}(i,e.circle.longitude,e.circle.radius));t.push(this.urlBuilder("",this.locationBuilder(`${r}`),""))}t.push(this.urlBuilder("color",e.color,":")),t.push(this.urlBuilder("weight",e.weight,":")),t.push(this.urlBuilder("fillcolor",e.fillcolor,":")),t.push(this.urlBuilder("geodesic",e.geodesic,":")),e.points&&t.push(this.urlBuilder("",this.locationBuilder(e.points),""));let r=t.filter(e=>e).join("%7C");return`path=${r}`}renderParts(){return this.paths.map(e=>this.renderPath(e))}renderMarkers(){let{markers:e,locationBuilder:t,location:i}=this;return(e.length?e.map(e=>{let i="markers=";switch(typeof e){case"string":i+=t.call(this,e);break;case"object":{let{colour:r,label:n,location:s}=e;i+=(r?`color:${r}|`:"")+(n?`label:${n}|`:"")+(s&&`${t.call(this,s)}|`)}}return i}):[`markers=${t.call(this,i)}`]).join("&")}generateUrl(){let e=this.renderParts()||[],t=this.renderBaseMap(),i=this.renderMarkers();return`${t}&${e}&${i}`}}e.s(["f",0,e=>{let{center:i,channel:s,className:a,client:o,container:d="img",format:l="png",language:c,location:u,maptype:m="roadmap",markers:p,paths:h,region:f,scale:y=1,signature:x,size:g="400x400",style:b,styleMap:j,visible:v,zoom:I=15}=e,[w,A]=g?g.split("x"):["400","400"],[S,T]=(0,r.useState)("");return(0,r.useEffect)(()=>{T(new n({center:i,channel:s,client:o,format:l,language:c,location:u,maptype:m,markers:p,paths:h,region:f,scale:y,signature:x,size:g,style:j,visible:v,zoom:I}).generateUrl())},[i,s,o,l,c,u,m,p,h,f,y,x,g,j,v,I]),(0,t.jsx)(d,{className:a,width:w,height:A,src:S,style:b,alt:"map"})}])},443919,e=>{"use strict";var t=e.i(391398),i=e.i(191788),r=e.i(280445),n=e.i(222351),s=e.i(738251),a=e.i(115871),o=e.i(755548),d=e.i(813843),l=e.i(741850),c=e.i(376733),u=e.i(411331),m=e.i(377198);let p=["gmail.com","outlook.com","hotmail.com","yahoo.com","icloud.com","mail.com","protonmail.com","tutanota.com","live.com","msn.com","aol.com","zoho.com","fastmail.com"];e.i(167241);var h=e.i(256829),f=e.i(396413);let y=(0,r.f)("div")`
  background-color: #fff;
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  margin-bottom: 0.5rem;
  padding: 1rem 0;
`,x=(0,r.f)("div")`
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
`,g=(0,r.f)("div")`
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
`;e.s(["f",0,e=>{let{avatar:r,editable:b=!0,avatarEditable:j=b,entity:v,entityName:I,linkTitleTo:w,relatedParties:A,onEdit:S,refetch:T}=e,k=(0,u.f)(),[C,$]=(0,i.useState)(null),[_,R]=(0,i.useState)(!1),U=(e=>{if(!e)return null;let t=null;t=e.includes("@")?(e=>{if(!e||!e.includes("@"))return null;try{let t=e.split("@")[1]?.toLowerCase();if(t&&!p.includes(t))return t;return null}catch(e){return null}})(e):(e=>{if(!e)return null;try{let t=e.replace(/^https?:\/\//,""),i=(t=t.replace(/^www\./,"")).split("/")[0];return i?.split(":")[0]||null}catch(e){return null}})(e);let i="pk_SDViFiouRqKwmhMyKrGTAQ";if(!t||!i)return null;let r=new URLSearchParams({size:"128",format:"png",fallback:"monogram",retina:"true",token:i});return`https://img.logo.dev/${encodeURIComponent(t)}?${r.toString()}`})(v.website||v.manager?.email),q=A&&A.length>0,L=(0,m.f)(C);(0,i.useEffect)(()=>{r?($(r),R(!1)):U?($(U),R(!0)):($(null),R(!1))},[r,U]);let M=e=>{let[t]=e;k.close(),$(t?.filename||null)};return(0,t.jsx)(y,{children:(0,t.jsxs)(d.f,{px:1.5,direction:"row",children:[(0,t.jsx)(d.f,{alignSelf:"center",fontSize:0,flexShrink:0,children:(0,t.jsxs)(x,{logoUrl:_,children:[(0,t.jsx)(n.f,{content:v?.name,src:L,onClick:j?()=>{k.show({content:(0,t.jsx)(f.f,{category:"avatar",entity:I,entityId:v?.id,filters:{category:"avatar"},onMediaAdd:M,refetch:T,type:"image"}),title:"Avatar"})}:void 0,style:{cursor:j?"pointer":"default"}}),j&&(0,t.jsx)(g,{className:"edit-text",children:"Edit"})]})}),(0,t.jsxs)(d.f,{pl:1.5,flex:q?1:void 0,minWidth:q?0:void 0,children:[(0,t.jsxs)(a.f,{color:"text.primary",fontSize:17,children:[w?(0,t.jsx)(h.f,{href:w,sx:{color:"secondary.main"},children:v?.name}):v?.name,v?.description&&(v?.descriptionLink?(0,t.jsx)(h.f,{href:v?.descriptionLink,target:"_blank",underline:"none",rel:"noopener noreferrer",children:(0,t.jsx)(a.f,{color:"text.secondary",variant:"body2",fontSize:14,mb:.5,children:v?.description})}):(0,t.jsx)(a.f,{color:"text.secondary",variant:"body2",fontSize:14,mb:.5,children:v?.description})),v?.website&&(0,t.jsx)(h.f,{href:v?.website.startsWith("http")?v?.website:`http://${v?.website}`,sx:{verticalAlign:"sub"},rel:"nofollow noopener noreferrer",target:"_blank",children:(0,t.jsx)(l.default,{color:"secondary",sx:{fontSize:"16px",ml:.75,mb:"1px"}})})]}),q&&(0,t.jsxs)(d.f,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[(0,t.jsxs)(a.f,{color:"text.secondary",variant:"body2",fontSize:14,minWidth:0,children:[(0,t.jsx)(s.f,{component:"span",children:"Related party: "}),A.map((e,i)=>(0,t.jsxs)("span",{children:[i>0&&", ",(0,t.jsx)(h.f,{href:`/dashboard/customers/view?id=${e.id}`,color:"secondary",underline:"hover",children:e.name})]},e.id))]}),b&&!!S&&(0,t.jsxs)(o.f,{onClick:S,type:"button",size:"small",variant:"contained",color:"secondary",sx:{fontSize:"12px",height:"24px",flexShrink:0},children:[(0,t.jsx)(c.default,{sx:{fontSize:"12px",mr:.5}}),"Edit"]})]}),b&&!q&&(0,t.jsx)(d.f,{direction:"row",justifyContent:"flex-start",children:!!S&&(0,t.jsxs)(o.f,{onClick:S,type:"button",size:"small",variant:"contained",color:"secondary",sx:{fontSize:"12px",height:"24px"},children:[(0,t.jsx)(c.default,{sx:{fontSize:"12px",mr:.5}}),"Edit"]})})]})]})})}],443919)},239189,e=>{"use strict";e.s(["N",0,["serviceRate","rebate"],"O",0,{serviceRate:"Service Rate",rebate:"Rebate"},"e",0,["grossPercent","costPlus"]])},436703,e=>{"use strict";e.s(["f",0,e=>{let t=e&&e.length>0&&e.find(e=>e.medium?.category==="avatar");if(!t)return null;let i=t?.medium?.meta?.thumbnails,r=i?.find?.(e=>"small"===e.name);return r?.relativePath||t.medium.filename||null}])},209906,e=>{"use strict";var t=e.i(159080),i=e.i(987123);let r=t.f`
  query GetJob($adminId: Int!, $number: String!) {
    job: Job(where: { adminId: { _eq: $adminId }, number: { _eq: $number } }) {
      id
      issueReportedDescription
      number
      invoiceNumber
      adminId
      title
      description
      reference
      referenceSupplier
      access
      aiSummary
      costCategory
      pricing
      supplierPricing
      timing
      timingStart
      timingEnd
      timingNormalHours
      paymentMethod
      customerSpendThreshold
      supplierSpendThreshold
      thresholdInformation
      time
      amount
      amountOutstanding
      invoicedToDate
      reconciledAmount
      amountToBeInvoiced
      amountOutstandingSupplier
      invoicedToDateSupplier
      reconciledAmountSupplier
      amountToBeInvoicedSupplier
      supplierLabourAmount
      supplierMaterialsAmount
      source
      discount
      timingStatus
      correctDuration
      correctStart
      correctEnd
      reportPassFail
      reportPassFailTitle
      requireReportRecommendations
      estimatedDuration
      estimatedDurationUnit
      anyTimeOption
      hourStart
      hourEnd
      onSiteTimingEnd
      jobReportTimingEnd
      quoteReturnedTimingEnd
      issueReportedDescription
      permitsLinks
      relatedLinks
      supplierVatTotal: supplierFinances(path: "amountInfo.vatTotal")
      reverseCharge
      cisPercentage
      assetCategory: AssetCategory {
        name
        id
      }
      assets: Assets(where: { entity: { _eq: "Job" } }) {
        id
        status
        entityId
        asset: Asset {
          id
          name
        }
      }
      issueTypes: Taxonomy(
        where: {
          entity: { _eq: "Job" }
          Taxonomy: { status: { _eq: "active" }, type: { _eq: "issueType" } }
        }
      ) {
        id
        issue: Taxonomy {
          id
          name
        }
      }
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
          meta
          type
        }
      }
      customerCustomVat: meta(path: "customerCustomVat")
      customer: Customer {
        meta
        defaultVatRate
      }
      supplierDeposit
      rebate
      status
      workStatus
      supplierNotes
      ppm
      quoted
      quoteNumber
      quoteDue
      quoteDueSupplier
      statusData
      scheduledAt
      createdAt
      updatedAt
      supplierId
      supplierUserId
      customerId
      customerUserId
      locationId
      managerId
      parentId
      serviceId
      slaId
      siteVisitStart
      siteVisitEnd
      siteVisitWeekends
      tenantId
      quoteCharge
      quoteChargeAmount
      jobScheduleId
      type
      meta
      jobMap
      assetsMap
      customerFinances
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

      admin: Admin {
        id
        name
        meta
        bankAccounts: BankAccounts {
          id
          bank
          stripeId
          accountNumber
          routingNumber
          bic
          iban
          status
          default
          createdAt
          meta
        }
        addresses: Addresses {
          id
          registered
          operating
          trading
          invoice
          status
          createdAt
          address: Address {
            id
            name
            addressLine1
            addressLine2
            addressLine3
            city
            county
            geo
            postCode
            country: Country {
              id
              name
            }
          }
        }
      }
      customer: Customer {
        id
        companyNumber
        createdAt
        name
        status
        type
        updatedAt
        website
        clientType
        managerId
        vatId
        defaultVatRate
        meta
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
        manager: Manager {
          id
          fullName
        }
        financial: Financial {
          id
          amountOutstanding
          approvalThreshold
          arrangementFee
          createdAt
          creditLimit
          creditRating
          defaultPaymentMethod
          invoicing
          serviceRate
          spendThreshold
          stripeId
          totalRevenue
          unpaidInvoices
        }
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
        addresses: Addresses(where: { entity: { _eq: "Account" } }) {
          ...AddressEntityFields
          address: Address {
            ...AddressFields
            country: Country {
              id
              name
            }
          }
        }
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
      }
      customerUser: CustomerUser {
        id
        name: nameFirst
        nameFirst
        nameLast
        phone
        status
        email
        createdAt
        fullName
        meta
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
      expenses: Expenses {
        id
        amount
        description
        markup
        total
        unit
        vat
        paid
      }
      sublocation: Sublocation {
        id
        name
      }
      location: Location {
        id
        access
        createdAt
        name
        contactUserId
        permitsRequired
        addresses: Addresses(where: { entity: { _eq: "Location" } }) {
          ...AddressEntityFields
          address: Address {
            ...AddressFields
            countryId
            country: Country {
              id
              name
              code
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
      financeLogs: JobFinanceLogs(order_by: { createdAt: desc }) {
        id
        type
        value
        difference
        createdAt
      }
      manager: Manager {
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
      quotations: SupplierQuotes(
        where: { status: { _neq: "cancelled" } }
        order_by: { quoteNumber: asc }
      ) {
        id
        createdAt
        jobId
        methodStatement
        notes
        quoteNumber
        startDate
        rebate
        recommended
        status
        totalDuration
        totalDurationUnit
        durationPrefix
        noticePeriod
        noticePeriodUnit
        meta
        updatedAt
        siteVisitAt
        type
        accountId
        lineItems: SupplierQuoteLineItems {
          id
          description
          item
          qty
          qtyUnit
          quoteId
          supplierTotal
          customerTotal
          type
          unitRate
          customerUnitRate
        }
        supplier: Supplier {
          id
          companyNumber
          createdAt
          name
          status
          type
          updatedAt
          website
          clientType
          managerId
          vatId
          meta
          accountUsers: Account_Users {
            user: User {
              id
              fullName
              nameFirst
              nameLast
              phone
              email
            }
          }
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
          manager: Manager {
            id
            fullName
          }
        }
        media: Media(where: { entity: { _eq: "Quotation" } }) {
          id
        }
      }
      report: JobReport {
        id
        completion
        meta
        notes
        timing
        passFailStatus
        recommendations
        comments
        createdAt
        updatedAt
      }
      service: Service {
        id
        name
        countryId
        currencyId
        customerDayRate
        customerDayRateOOH
        customerDayRatePremium
        customerHourRate
        customerHourRateOOH
        customerHourRatePremium
        supplierDayRate
        supplierDayRateOOH
        supplierDayRatePremium
        supplierHourRate
        supplierHourRateOOH
        supplierHourRatePremium
        minimumInterval
        minimumLength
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
      media: Media(where: { entity: { _eq: "Job" } }) {
        id
        item: Medium {
          id
          name
          type
          filename
          category
          meta
        }
      }
      relatedCustomers: JobRelatedCustomers {
        id
        accountId
      }
      supplier: Supplier {
        id
        companyNumber
        createdAt
        name
        status
        type
        updatedAt
        website
        clientType
        managerId
        vatId
        meta
        reverseCharge
        cisStatus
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
        manager: Manager {
          id
          fullName
        }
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
        addresses: Addresses(where: { entity: { _eq: "Account" } }) {
          ...AddressEntityFields
          address: Address {
            ...AddressFields
            country: Country {
              id
              name
            }
          }
        }
      }
      supplierUser: SupplierUser {
        id
        meta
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
      supplierOffers: SupplierOffers {
        id
        status
        rate
        dayRate
        meta
        heldSupplierUserId
        heldScheduledAt
        heldAt
        heldByUserId
        notes
        statusLog
        accountId
        account: Supplier {
          id
          companyNumber
          createdAt
          name
          status
          type
          updatedAt
          website
          clientType
          managerId
          vatId
          meta
          serviceSchedules: ServiceSchedule(
            where: { status: { _eq: "active" }, entity: { _eq: "Supplier" } }
          ) {
            id
            serviceId
            normal
            ooh
            premium
          }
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
          manager: Manager {
            id
            fullName
          }
        }
      }
      tenant: Tenant {
        id
        companyNumber
        createdAt
        name
        status
        type
        updatedAt
        website
        clientType
        managerId
        vatId
        meta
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
        manager: Manager {
          id
          fullName
        }
      }
      tenantUser: TenantUser {
        id
        fullName
        nameFirst
        nameLast
        email
        phone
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
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        id
        taxonomyId
        comments
        taxonomy: Taxonomy {
          name
          meta
        }
      }
      quoteSummary: Taxonomy(where: { Taxonomy: { type: { _eq: "quoteSummary" } } }) {
        id
        taxonomyId
        comments
        taxonomy: Taxonomy {
          name
          meta
        }
      }
      answers: Taxonomy(
        where: { Taxonomy: { type: { _eq: "jobQuestion" } } }
        order_by: { taxonomyId: asc }
      ) {
        id
        taxonomyId
        comments
        taxonomy: Taxonomy {
          name
        }
      }
      costCategoryTaxonomy: CostCategory {
        id
        name
      }
      parentJob: ParentJob {
        createdAt
        id
        number
        reference
        status
        title
        type
      }
      childJobs: Jobs {
        createdAt
        id
        number
        reference
        status
        title
        type
      }
      compliance: Compliance {
        id
      }
      form: FormSubmissions(where: { entity: { _in: ["Job", "Ppm"] } }) {
        id
        formId
        formFields
        submissionData
        entity
        entityId
        type
        pdfGenerationStatus
        pdfGenerationId
        form: FormSubmissionsForm {
          name
          status
          description
          settings
          updatedAt
        }
      }
    }
  }
  ${i.a}
  ${i.S}
`,n=t.f`
  mutation UpdateJob($id: Int!, $changes: Job_set_input) {
    update_Job_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
      status
    }
  }
`;t.f`
  query GetIssueTypesForSelect {
    issueTypes: Taxonomy(where: { type: { _eq: "issueType" } }) {
      value: id
      label: name
    }
  }
`;let s=t.f`
  query GetSLAsForJobManage($customerId: Int!, $locationId: Int!) {
    customerSlas: SLA_Entity(
      where: { entityId: { _eq: $customerId }, entity: { _eq: "Account" } }
    ) {
      sla: SLA {
        name
      }
      id
      inUse
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
      jobReport
      jobReportUnit
      createdAt
      updatedAt
      notes
      slaId
    }
    locationSlas: SLA_Entity(
      where: { entityId: { _eq: $locationId }, entity: { _eq: "Location" } }
    ) {
      sla: SLA {
        name
      }
      id
      inUse
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
      jobReport
      jobReportUnit
      createdAt
      updatedAt
      notes
      slaId
      entity
    }
    slas: SLA(where: { status: { _eq: "active" } }, order_by: { name: asc }) {
      id
      label: name
      notes
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
      jobReport
      jobReportUnit
      createdAt
      updatedAt
      type
      subtype
    }
  }
`,a=t.f`
  query GetJobFinanceLogs($jobId: Int!) {
    logs: JobFinanceLog(where: { jobId: { _eq: $jobId } }, order_by: { createdAt: desc }) {
      id
      type
      value
      difference
      createdAt
      meta
    }
    jobInfo: Job_by_pk(id: $jobId) {
      id
      type
      statusData
      pricing
      supplierPricing
      invoiceAmountCustomer
      invoiceAmountSupplier
      markupSupplierCost: meta(path: "markupSupplierCost")
      invoices: Invoices(where: { entity: { _eq: "Job" } }) {
        invoiceType
      }
      customerCustomVat: meta(path: "customerCustomVat")
      jobSchedule: JobSchedule {
        invoiceBasis
      }
      customer: Customer {
        rateType: meta(path: "$.finance.rateType")
        serviceRateType: meta(path: "$.finance.serviceRateType")
        serviceRateLabour: meta(path: "$.finance.serviceRateLabour")
        serviceRateExpenses: meta(path: "$.finance.serviceRateExpenses")
        defaultVatRate
      }
      timings: JobTimings(order_by: { id: desc }) {
        id
        status
        createdAt
      }
    }
  }
`,o=t.f`
  mutation calculateJobFinance(
    $jobId: Int
    $invoiceType: String
    $customerId: Int
    $scheduleId: Int
    $locationId: Int
    $skipErrors: Boolean
  ) {
    calculateJobFinance(
      jobId: $jobId
      invoiceType: $invoiceType
      customerId: $customerId
      scheduleId: $scheduleId
      locationId: $locationId
      skipErrors: $skipErrors
    ) {
      data
    }
  }
`,d=t.f`
  subscription GetJobTimings($adminId: Int!, $number: String!) {
    timings: JobTiming(
      where: { Job: { adminId: { _eq: $adminId }, number: { _eq: $number } } }
      order_by: { id: desc }
    ) {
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
`;e.s(["T",0,o,"D",0,r,"E",0,a,"W",0,s,"U",0,d,"x",0,n])},588964,e=>{"use strict";var t=e.i(391398),i=e.i(691567),r=e.i(668921),n=e.i(152078),s=e.i(471973),a=e.i(606255),o=e.i(984636),d=e.i(530252),l=e.i(813843),c=e.i(115871),u=e.i(544005);let m={options:[],error:!1,helperText:"",stackProps:{},formControlProps:{},labelLeft:!1},p=e=>{let i=(0,u.f)(e,m),{label:p,options:f,error:y,helperText:x,stackProps:g={},formControlProps:b={},labelLeft:j}=i,v=e=>{let{children:i}=e;return(0,t.jsx)(t.Fragment,{children:i})};return(0,t.jsxs)(r.f,{sx:{m:3},error:y,variant:"standard",...b,children:[(0,t.jsxs)(l.f,{...j&&h,children:[p&&(0,t.jsx)(a.f,{id:"radio-group",color:"secondary",children:p}),(0,t.jsx)(o.f,{...i,"aria-labelledby":"radio-group",children:(0,t.jsx)(l.f,{...g,children:f.map(e=>{let{value:i,label:r,icon:s,ParentComponent:a=v}=e;return(0,t.jsx)(a,{children:(0,t.jsx)(n.f,{value:i,control:(0,t.jsx)(d.f,{color:"secondary"}),label:(0,t.jsxs)(l.f,{direction:"row",alignItems:"center",spacing:1,children:[s,(0,t.jsx)(c.f,{children:r})]})})})})})})]}),(0,t.jsx)(s.f,{children:x})]})};p.propTypes={label:i.default.string,options:i.default.arrayOf(i.default.shape({label:i.default.string.isRequired,value:i.default.any.isRequired,ParentComponent:i.default.elementType})),error:i.default.bool,helperText:i.default.string,stackProps:i.default.object,formControlProps:i.default.object,labelLeft:i.default.bool};let h={direction:"row",alignItems:"center",flexWrap:"wrap",spacing:1};e.s(["f",0,p])},510123,e=>{"use strict";var t=e.i(391398),i=e.i(191788),r=e.i(362537),n=e.i(432171),s=e.i(773412),a=e.i(159080);let o=a.f`
  fragment TaskFields on Task {
    id
    status
    priority
    title
    content
    dueDate
    assignedUser: AssignedUser {
      id
      fullName
    }
  }
`,d=a.f`
  query GetTasks(
    $jobId: Int
    $customerId: Int
    $supplierId: Int
    $locationId: Int
    $assignedUserId: Int
    $limit: Int
    $offset: Int
    $orderBy: Task_order_by!
  ) {
    tasks: Task(
      where: {
        jobId: { _eq: $jobId }
        customerId: { _eq: $customerId }
        supplierId: { _eq: $supplierId }
        locationId: { _eq: $locationId }
        assignedUserId: { _eq: $assignedUserId }
      }
      limit: $limit
      offset: $offset
      order_by: [$orderBy]
    ) {
      ...TaskFields
    }
    meta: Task_aggregate(
      where: {
        jobId: { _eq: $jobId }
        customerId: { _eq: $customerId }
        supplierId: { _eq: $supplierId }
        locationId: { _eq: $locationId }
        assignedUserId: { _eq: $assignedUserId }
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }

  ${o}
`,l=a.f`
  subscription GetTasks(
    $jobId: Int
    $customerId: Int
    $supplierId: Int
    $locationId: Int
    $assignedUserId: Int
    $limit: Int
    $offset: Int
    $orderBy: Task_order_by!
  ) {
    tasks: Task(
      where: {
        jobId: { _eq: $jobId }
        customerId: { _eq: $customerId }
        supplierId: { _eq: $supplierId }
        locationId: { _eq: $locationId }
        assignedUserId: { _eq: $assignedUserId }
      }
      limit: $limit
      offset: $offset
      order_by: [$orderBy]
    ) {
      ...TaskFields
    }
  }
  ${o}
`;var c=e.i(498681),u=e.i(594301),m=e.i(98762),p=e.i(871931),h=e.i(760981),f=e.i(302966),y=e.i(738251),x=e.i(755548),g=e.i(799083),b=e.i(76381),j=e.i(152078),v=e.i(813843),I=e.i(115871),w=e.i(747112),A=e.i(220490),S=e.i(101934),T=e.i(106850),k=e.i(280445),C=e.i(529292),$=e.i(885783),_=e.i(337089);let R=e=>{let{title:i="",dueDate:r,priority:n,status:s,content:a,assigned:o,onView:d=()=>{}}=e;return(0,t.jsxs)(U,{variant:"outlined",children:[(0,t.jsxs)(T.f,{sx:{padding:1},children:[(0,t.jsxs)(v.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)($.f,{priority:n}),(0,t.jsx)(_.f,{status:s})]}),(0,t.jsxs)(I.f,{mt:1,variant:"h6",sx:{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:[i,"  "]}),(0,t.jsx)(I.f,{mt:1,sx:{height:"63px",overflow:"hidden"},children:a}),o&&(0,t.jsxs)(I.f,{variant:"subtitle2",children:["Assigned by ",o]})]}),(0,t.jsxs)(S.f,{sx:{display:"flex",justifyContent:"space-between",pt:0},children:[(0,t.jsx)(x.f,{variant:"contained",color:"secondary",onClick:d,sx:{height:"30px"},children:"View"}),(0,t.jsx)(q,{variant:"subtitle2",children:r})]})]})},U=(0,k.f)(A.f)(e=>{let{theme:t}=e;return{display:"flex",flexDirection:"column",justifyContent:"space-between",maxHeight:"210px",minWidth:"280px",backgroundColor:t.palette.muiCardGray.main}}),q=(0,k.f)(I.f)(e=>{let{theme:t}=e;return{alignSelf:"flex-end",fontWeight:700,color:(0,C.V)(t.palette.black.main,.46)}});var L=e.i(811179),M=e.i(411331),D=e.i(265387),N=e.i(398038);let F={item:"dueDate",order:"desc"};e.s(["f",0,e=>{let{jobId:a,customerId:o,supplierId:A,locationId:S,subscription:T,accordionSx:k,expanded:C,showMyTaskButton:$=!1,onChangeExpanded:_=()=>{}}=e,U=(0,M.f)(),{user:q}=(0,u.f)(),{can:P}=(0,c.f)(),E=P("task.create"),{initialData:B}=(0,m.Y)({filters:{jobId:a,customerId:o,supplierId:A,locationId:S},initialSort:F}),[J,V]=(0,i.useState)(!1),O={...B,assignedUserId:J?q.id:B.userId},{loading:z,data:{tasks:Y}={tasks:[],meta:{aggregate:{totalCount:0}}}}=(0,n.t)(d,{variables:{...O},skip:T}),{loading:H,data:{tasks:G}={tasks:[]}}=(0,s.f)(l,{variables:{...O},skip:!T}),W=(0,i.useCallback)(e=>{let{id:i}=e;U.show({content:(0,t.jsx)(L.DetailsTaskForm,{id:i,close:U.close}),title:"Task Details",submitForm:"taskDetailsForm",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"100vw",lg:"90vw",lg2:"80vw",query:{task_id:i.toString()},keepPrevQueryOnOpen:!0})},[U]),{open:Q}=(0,N.f)(W,"task_id"),K=(T?G:Y).map(e=>({id:e.id,status:e.status,priority:e.priority,title:e.title,content:e.content,dueDate:(0,r.default)(e.dueDate).format("YYYY-MM-DD"),assignedUser:e.assignedUser?.fullName,item:e,actions:""}));return(0,t.jsx)(y.f,{children:(0,t.jsxs)(p.f,{expanded:C,onChange:_,sx:k,defaultExpanded:!0,children:[(0,t.jsx)(f.f,{expandIcon:(0,t.jsx)(w.f,{}),children:(0,t.jsx)(I.f,{variant:"h6",children:"Tasks"})}),(0,t.jsx)(h.f,{sx:{paddingTop:0},children:(0,t.jsxs)(v.f,{width:"100%",spacing:1,children:[(0,t.jsxs)(v.f,{width:"100%",direction:"row",justifyContent:"space-between",alignItems:"center",children:[(0,t.jsx)(I.f,{children:"Current task in progress"}),$&&(0,t.jsx)(j.f,{control:(0,t.jsx)(g.f,{color:"secondary",checked:J,onChange:e=>{e.stopPropagation(),V(e=>!e)}}),label:"My Tasks"})]}),(0,t.jsx)(v.f,{width:"100%",direction:"row",spacing:2,pb:1,sx:{overflowX:"scroll"},children:z||H?(0,t.jsx)(v.f,{width:"100%",direction:"row",justifyContent:"center",children:(0,t.jsx)(b.f,{color:"secondary"})}):K.map(e=>(0,t.jsx)(R,{dueDate:e.dueDate,priority:e.priority,status:e.status,title:e.title,content:e.content,assigned:e.assignedUser,onView:t=>Q({id:e.id})}))}),E&&(0,t.jsx)(v.f,{direction:"row",justifyContent:"center",children:(0,t.jsx)(x.f,{variant:"contained",color:"secondary",onClick:e=>{e.preventDefault(),e.stopPropagation(),U.show({content:(0,t.jsx)(D.f,{jobId:a,customerId:o,supplierId:A,locationId:S,close:e=>{U.close(),Q({id:e})}}),title:"Create Task",xs3:"100vw",sm:"100vw",sm2:"80vw",sm3:"70vw",md2:"60vw",lg:"50vw",lg2:"40vw",keepPrevQueryOnOpen:!0})},children:"Add new task"})})]})})]})})}],510123)},265387,398038,e=>{"use strict";var t=e.i(391398),i=e.i(362537),r=e.i(98926),n=e.i(776204),s=e.i(511667),a=e.i(974261),o=e.i(422411),d=e.i(424894),l=e.i(428424),c=e.i(76381),u=e.i(813843),m=e.i(652148),p=e.i(588964),h=e.i(722394),f=e.i(962379),y=e.i(230512),x=e.i(594301),g=e.i(394989),b=e.i(941062);e.i(864980);var j=e.i(790388),v=e.i(856688),I=e.i(640859),w=e.i(191788),A=e.i(54100),S=e.i(21557),T=e.i(202711),k=e.i(280321),C=e.i(738251),$=e.i(341056),_=e.i(498681),R=e.i(620291),U=e.i(867586),q=e.i(593626),L=e.i(885549),M=e.i(116823),D=e.i(877602),N=e.i(271775),F=e.i(144634),P=e.i(441625);async function E(e,t,i,r){if(i.value&&i.formFields){var n;await e.mutate({mutation:P.O,variables:{formId:Number(i.value),userId:i.userId||r,submissionData:(e=>{if(e)return{...e}})(i.submissionData),formFields:(n=i.formFields)?Array.isArray(n)?n:[n]:[],entity:"Task",entityId:t}})}}e.i(604265);let B=w.default.memo(A.f);e.s(["f",0,e=>{let{jobId:A,customerId:P,supplierId:J,locationId:V,close:O}=e,{user:z}=(0,x.f)(),Y=(0,r.f)(),H=(0,_.f)(),G=H?.admin?.modules?.formBuilder||!1,W=(0,S.f)(),Q=(0,I.f)(),{createMediaInput:K,loadingAddMedia:X}=(0,v.t)("Task",z.adminId,z.id),{handleSubmit:Z,watch:ee,setValue:et,control:ei,errors:er,register:en,formState:es,setError:ea,clearErrors:eo}=(0,o.G)({defaultValues:{priority:"urgent",relatedLinks:[],customerAccount:null,assignedCustomer:null},resolver:(0,d.yupResolver)(b.f)}),ed=ee("customerAccount"),el=ee("relatedLinks"),ec=ee("attachments"),eu=ee("formSubmission"),em=ee("dueDate"),[ep,eh]=(0,w.useState)(!1),[ef,ey]=(0,w.useState)(!1),[ex,eg]=(0,w.useState)(""),[eb,ej]=(0,w.useState)(""),ev=(0,w.useRef)(ex);(0,w.useEffect)(()=>{ev.current=ex},[ex]);let eI=(0,N.f)(ex),ew=em&&ep?eI?(0,i.default)(em).format("YYYY-MM-DD-HH-mm"):(0,i.default)(em).format("YYYY-MM-DD"):null;(0,w.useEffect)(()=>{P&&et("customerAccount",{value:P,label:""},{shouldDirty:!1})},[P,et]),(0,w.useEffect)(()=>{if(!ep||!em)return;let e=(0,F.v)(em,ev.current,{syncStartToDueDate:!0});e.rruleString&&(eg(e.rruleString),ej(e.rruleText))},[ew,ep,eI,em]);let[eA,{isLoading:eS}]=(0,s.f)("/task",{queryKey:"create-task-rest",method:"POST",baseUrl:a.M,onError:e=>{W.show({content:e.message||D.G,severity:"error"})}}),[eT,{loading:ek}]=(0,n.f)(y.A,{refetchQueries:["GetTasksTable"],onError:()=>{W.show({content:"Failed to create task",severity:"error"})}}),eC=(0,w.useCallback)(e=>{et("content",e.textContent),et("editorState",e.json)},[et]),e$=(0,w.useCallback)((e,t)=>{eg(e),ej(t)},[]),e_=async e=>{let t;if(ep){if(!e.dueDate)return void W.show({content:"Set a due date before enabling recurrence.",severity:"error"});if(ef)return void W.show({content:"Check the recurrence end date.",severity:"error"});if(!ex)return void W.show({content:D.G,severity:"error"})}let i=await K(e.attachments),r=(0,T.f)(e.relatedLinks),n=(0,k.n)(e.relatedLinks),s=(0,k.U)(e.relatedLinks),a=(0,L.D)(e,P||r),o={status:l.k.NEW,priority:e.priority,relatedLinks:e.relatedLinks,title:e.title,content:e.content,editorState:e.editorState,dueDate:e.dueDate,adminId:z.adminId,userId:z.id,assignedAccountId:(0,L.E)(e,z.adminId),assignedUserId:(0,L.w)(e),jobId:A,customerId:a,supplierId:J||n,locationId:V||s},d=eu?.value&&eu?.formFields?{formId:Number(eu.value),userId:eu.userId||z.id,formFields:Array.isArray(eu.formFields)?eu.formFields:[eu.formFields],submissionData:eu.submissionData??null}:void 0,c=!1;if(ep&&ex){c=!0;let e=await eA({body:{...o,recurrence_rule:ex,recurrence_description:eb,...d?{form:d}:{}}});if(!(t=e?.id))return;await Y.refetchQueries({include:["GetTasksTable","GetCustomerTasksTable"]})}else{let{data:e}=await eT({variables:{objects:[o]}});if(!e||!e.insert_Task?.returning?.[0]?.id)return;t=e.insert_Task.returning[0].id}if(!t)return;let u=!0,m=(0,v.w)(i);if(m.length>0)try{await Q({entity:"Task",entityId:t,files:m})}catch{u=!1,W.show({content:"Task created but its files could not be attached.",severity:"warning",color:"info"})}if(!c&&eu?.value&&eu?.formFields)try{await E(Y,t,eu,z.id)}catch{u=!1,W.show({content:"Task created but the form could not be linked.",severity:"warning",color:"info"})}u&&W.show({content:"Task created successfully",severity:"success"}),O?.(t)};return ek||eS||X?(0,t.jsx)(u.f,{width:"100%",direction:"column",justifyContent:"center",alignItems:"center",children:(0,t.jsx)(c.f,{color:"secondary"})}):(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:Z(e_),children:(0,t.jsxs)(u.f,{direction:"column",spacing:3,children:[(0,t.jsx)(o.e,{control:ei,name:"title",render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(m.f,{variant:"standard",color:"secondary",label:"Title",value:i,onChange:r,error:!!er.title,helperText:er.title?.message})}}),(0,t.jsx)(B,{handleChange:eC}),(0,t.jsx)(o.e,{control:ei,name:"priority",render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(p.f,{label:"Priority:",labelLeft:!0,stackProps:{direction:"row",flexWrap:"wrap"},options:l.s,value:i,onChange:r,error:er.priority,helperText:er.priority?.message})}}),(0,t.jsx)(o.e,{control:ei,name:"dueDate",defaultValue:null,render:e=>{let{value:r,onChange:n}=e;return eI?(0,t.jsx)(f.f,{label:"Due date",format:"Do MMM YYYY HH:mm",ampm:!1,minutesStep:15,minDateTime:(0,i.default)(),value:r?(0,i.default)(r):null,onChange:e=>{n(e&&(0,i.default)(e).isValid()?(0,i.default)(e).toDate():null)},slotProps:{textField:{fullWidth:!0,variant:"standard",color:"secondary",error:!!er.dueDate,helperText:er.dueDate?.message}}}):(0,t.jsx)(h.f,{label:"Due date",format:"Do MMM YYYY",minDate:(0,i.default)().startOf("day"),value:r?(0,i.default)(r):null,onChange:e=>{let t=(0,F.p)(e);n(t?t.toDate():null)},slotProps:{textField:{fullWidth:!0,variant:"standard",color:"secondary",error:!!er.dueDate,helperText:er.dueDate?.message}}})}}),(0,t.jsx)(o.e,{name:"assignedUser",control:ei,defaultValue:null,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(R.f,{value:i,onChange:r,error:!!er.assignedUser,helperText:er.assignedUser?.value?.message})}}),(0,t.jsx)(o.e,{name:"customerAccount",control:ei,defaultValue:null,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(U.f,{value:i,onChange:e=>{r(e),et("assignedCustomer",null)},error:!!er.customerAccount,helperText:er.customerAccount?.message})}}),(0,t.jsx)(o.e,{name:"assignedCustomer",control:ei,defaultValue:null,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(q.f,{customerAccountId:ed?.value??null,value:i,onChange:r,error:!!er.assignedCustomer,helperText:er.assignedCustomer?.message})}}),(0,t.jsx)(g.f,{values:el,setValue:et,name:"relatedLinks"}),(0,t.jsx)(M.f,{dueDate:em?(0,i.default)(em):null,frequency:ex,onRecurrenceEnabledChange:eh,onFrequencyChange:e$,onFrequencyErrorChange:ey,setValue:et}),(0,t.jsx)(j.f,{values:ec,setValue:et}),(0,t.jsx)(o.e,{name:"content",control:ei,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)("input",{value:i,onChange:r,type:"hidden"})}}),(0,t.jsx)(o.e,{name:"editorState",control:ei,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)("input",{value:i,onChange:r,type:"hidden"})}}),(0,t.jsx)(o.e,{name:"relatedLinks",control:ei,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)("input",{value:i,onChange:r,type:"hidden"})}}),(0,t.jsx)(o.e,{name:"attachments",control:ei,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)("input",{value:i,onChange:r,type:"hidden"})}}),G&&(0,t.jsx)(C.f,{children:(0,t.jsx)($.f,{control:ei,errors:er,register:en,setValue:et,formState:es,setError:ea,clearErrors:eo,hasPreview:!0,entity:"Task",entityId:null})})]})})}],265387);var J=e.i(203828);e.s(["f",0,function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"id",{query:i}=(0,J.useRouter)(),r=(0,w.useRef)(!1);return(0,w.useEffect)(()=>{let n=i[t],s=Number(n);r.current||!n||isNaN(s)||e({id:s}),r.current=!0},[e,i,t]),{open:(0,w.useCallback)(t=>{let{id:i}=t;e({id:i})},[e])}}],398038)},520561,e=>{"use strict";var t=e.i(209906);let i=async(e,i,r)=>{let n=null,s=null,a=null,o=null,d=[];return r&&"supplier"!==r||d.push(e.mutate({mutation:t.T,variables:{jobId:i,invoiceType:"supplier"}}).then(e=>{n=e?.data?.calculateJobFinance?.data?.persistentData||null}).catch(e=>{a=e})),r&&"supplier"===r||d.push(e.mutate({mutation:t.T,variables:{jobId:i,invoiceType:"customerVat"}}).then(e=>{s=e?.data?.calculateJobFinance?.data?.persistentData||null}).catch(e=>{o=e})),await Promise.all(d),{financeSupplier:n,financeCustomer:s,supplierError:a,customerError:o}},r=async e=>{let{client:i,customerId:r,scheduleId:n,locationId:s,skipErrors:a=!1}=e;return i.mutate({mutation:t.T,variables:{customerId:r,scheduleId:n,locationId:s,skipErrors:a}})};e.s(["L",0,r,"f",0,i])},63886,e=>{"use strict";e.s(["f",()=>j],63886);var t=e.i(391398),i=e.i(871931),r=e.i(760981),n=e.i(302966),s=e.i(482384),a=e.i(795617),o=e.i(362407),d=e.i(411331),l=e.i(280445),c=e.i(760814),u=e.i(489129);let m=e=>{let{propertyId:i,propertyName:r}=e,n=(0,d.f)();return(0,t.jsx)(p,{onClick:()=>{n.show({title:"Property information",content:(0,t.jsx)(u.f,{propertyId:i,toggleShow:n.close})})},children:r})},p=c.U.a.withConfig({displayName:"property-link__StyledLink",componentId:"sc-d818312b-0"})`
  cursor: pointer;
  text-decoration: none;
`;var h=e.i(115871),f=e.i(747112),y=e.i(813843),x=e.i(740790),g=e.i(773831),b=e.i(376733);let j=e=>{let{access:i,address:s,edit:l=!1,entity:c,entityId:u,id:p,name:j,refetch:w,showMap:A=!1,showLink:S=!0,title:T="Address",type:k}=e,C=(0,d.f)(),$=e=>{e&&w&&w()},_=(0,a.D)(s);return(0,t.jsxs)(I,{defaultExpanded:!0,children:[(0,t.jsx)(n.f,{expandIcon:(0,t.jsx)(f.f,{}),children:(0,t.jsxs)(y.f,{direction:"row",alignItems:"center",spacing:1,children:[(0,t.jsx)(h.f,{typography:"h6",children:T}),l&&(0,t.jsx)(g.f,{onClick:e=>{e.stopPropagation(),C.show({content:(0,t.jsx)(o.f,{entity:c,entityId:u,id:p,onSubmit:$,addressId:s.id,type:k}),submit:!1,title:"Manage addresses"})},size:"small",children:(0,t.jsx)(b.default,{sx:{height:"17px",width:"17px"}})})]})}),(0,t.jsx)(r.f,{sx:{pt:0},children:(0,t.jsxs)(x.f,{container:!0,children:[(0,t.jsxs)(x.f,{item:!0,xs:6,children:[j&&(0,t.jsxs)(y.f,{mb:1,children:[(0,t.jsx)(h.f,{color:"text.secondary",children:"Property"}),(0,t.jsx)(h.f,{variant:"body2",children:S?(0,t.jsx)(m,{propertyId:u,propertyName:j}):j})]}),"invoice"===k&&s.invoicingEntity&&(0,t.jsxs)(y.f,{mb:1,children:[(0,t.jsx)(h.f,{color:"text.secondary",children:"Invoicing Entity"}),(0,t.jsx)(h.f,{variant:"body2",children:s.invoicingEntity})]}),s.name&&"invoice"!==k&&(0,t.jsxs)(y.f,{mb:1,children:[(0,t.jsx)(h.f,{color:"text.secondary",children:"Name"}),(0,t.jsx)(h.f,{variant:"body2",children:s.name})]}),(0,t.jsx)(h.f,{color:"text.secondary",children:"Address"}),(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:s.addressLine1}),s.addressLine2&&(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:s.addressLine2}),s.addressLine3&&(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:s.addressLine3}),(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:s.city}),(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:s.postCode}),(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:s.county}),i&&(0,t.jsxs)(y.f,{spacing:.5,children:[(0,t.jsx)(h.f,{variant:"subtitle2",children:"Access"}),(0,t.jsx)(h.f,{variant:"body2",children:i})]})]}),(0,t.jsx)(x.f,{item:!0,xs:6,children:A&&(0,t.jsx)(v,{center:_,location:_,markers:[_],style:{width:"100%",height:"auto"}})})]})})]})},v=(0,l.f)(s.f)(e=>{let{theme:t}=e;return{display:"block",maxWidth:"250px",width:"100%",height:"auto",marginLeft:"4px",border:`1px solid ${t.palette.secondary.main}`,borderRadius:"10px"}}),I=(0,l.f)(i.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`},785744,581384,e=>{"use strict";e.s(["f",0,20],581384);let t=e=>{if(null==e||"string"==typeof e&&""===e.trim())return null;let t="string"==typeof e?Number(e):e;return"number"!=typeof t||!Number.isFinite(t)||t<0||t>100?null:t};e.s(["u",0,e=>{if(e.jobCustomVat?.enabled){let i=t(e.jobCustomVat.rate);if(null!==i)return i}let i=t(e.customerDefaultVatRate);return null!==i?i:20},"H",0,t],785744)},995070,e=>{"use strict";e.s(["i",0,"VAT rate must be between 0 and 100, to a maximum of 2 decimal places.","r",0,"Enter a VAT rate.","b",0,e=>{if(null==e||Number.isNaN(e))return!0;let t=100*e;return Math.abs(t-Math.round(t))<=1e-9*Math.max(1,Math.abs(t))},"H",0,e=>{let{value:t,validity:i}=e.target;return i.badInput?0/0:""===t?null:Number(t)}])},489129,e=>{"use strict";e.s(["f",()=>p]);var t=e.i(391398),i=e.i(191788),r=e.i(432171),n=e.i(203828),s=e.i(553875),a=e.i(76381),o=e.i(436703),d=e.i(847474),l=e.i(946894),c=e.i(443919),u=e.i(757157),m=e.i(63886);let p=e=>{let{propertyId:p,toggleShow:h}=e,f=(0,n.useRouter)();(0,i.useEffect)(()=>{let e=()=>{h()};return f.events.on("routeChangeComplete",e),()=>{f.events.off("routeChangeComplete",e)}},[f.events,h]);let{loading:y,data:{location:x}={location:null}}=(0,r.t)(l.f,{variables:{id:p}}),g=(0,i.useMemo)(()=>x?.customer.find(e=>"primary"===e.linkType)?.account,[x]),b=(0,d.w)(x,"registered"),j=(0,d.w)(x,"invoice"),v=(0,i.useMemo)(()=>({accountName:g?.name,country:b?.address?.country?.name,createdAt:x?.createdAt,fullName:x?.user?.fullName,phone:x?.user?.phone}),[g?.name,x,b]);return y?(0,t.jsx)(s.f,{sx:{zIndex:1e5},open:!0,children:(0,t.jsx)(a.f,{color:"secondary"})}):x?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c.f,{avatar:(0,o.f)(g?.media),editable:!1,entity:{id:x.id,description:g?.name,name:x.name},entityName:"Location",linkTitleTo:`/dashboard/properties/view?id=${x.id}`}),(0,t.jsx)(u.f,{contactUser:v}),b&&(0,t.jsx)(m.f,{address:b.address,edit:!1,entity:"Location",entityId:x.id,id:b.id,showMap:!0,title:"Address",type:"registered"}),j&&(0,t.jsx)(m.f,{address:j.address,edit:!1,entity:"Location",entityId:x.id,id:j.id,title:"Invoice address",type:"invoice"})]}):null}},946894,757157,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetProperty($id: Int!) {
    location: Location_by_pk(id: $id) {
      id
      createdAt
      name
      addresses: Addresses(order_by: { id: asc }, where: { entity: { _eq: "Location" } }) {
        id
        registered
        invoice
        address: Address {
          id
          name
          addressLine1
          addressLine2
          addressLine3
          city
          county
          geo
          postCode
          country: Country {
            id
            name
            code
          }
        }
      }
      customer: Account_Locations(where: { Account: { type: { _eq: "customer" } } }) {
        linkType
        account: Account {
          id
          name
          media: Media {
            id
            medium: Medium {
              id
              category
              filename
              meta
            }
          }
        }
      }
      user: User {
        id
        fullName
        phone
      }
    }
  }
`;e.s(["f",0,i],946894);var r=e.i(391398),n=e.i(871931),s=e.i(760981),a=e.i(302966),o=e.i(280445),d=e.i(115871),l=e.i(747112),c=e.i(813843),u=e.i(740790),m=e.i(65295);let p=(0,o.f)(n.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`;e.s(["f",0,e=>{let{contactUser:t}=e;return(0,r.jsxs)(p,{defaultExpanded:!0,children:[(0,r.jsx)(a.f,{expandIcon:(0,r.jsx)(l.f,{}),children:(0,r.jsx)(c.f,{direction:"row",alignItems:"center",spacing:1,children:(0,r.jsx)(d.f,{typography:"h6",children:"Contact"})})}),(0,r.jsx)(s.f,{sx:{pt:0},children:(0,r.jsxs)(u.f,{container:!0,spacing:1,children:[(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Account"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.accountName||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Name"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.fullName||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Position"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.position||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Phone number"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.phone||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Country"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.country||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Date added"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.createdAt?(0,m.f)(t?.createdAt):"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Permits required"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.permitsRequired?"Yes":"No"})]}),t?.xeroContactId&&(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Xero contact ID"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.xeroContactId})]})]})})]})}],757157)},741850,(e,t,i)=>{"use strict";var r=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var n=r(e.r(421506)),s=e.r(391398);i.default=(0,n.default)((0,s.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"}),"Language")}]);