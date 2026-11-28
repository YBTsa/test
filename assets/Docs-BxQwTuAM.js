import{n as e}from"./rolldown-runtime-WkwZ5CU-.js";import{Ct as t,Et as n,J as r,Ot as i,Q as a,St as o,_ as s,_t as c,a as l,c as u,ct as d,ht as f,i as p,jt as m,n as h,o as g,q as _,s as v,t as y,tt as b,v as x,vt as S,xt as C}from"./CopyButton-D6lwVppT.js";import{a as w,i as T,n as E,r as D,t as O}from"./index-DFBU0Kx7.js";import{r as ee,t as k}from"./useFieldControlProps-PMUYJCal.js";var A=e(m(),1),j=(e,t)=>{var n;let{size:r=`medium`,...i}=e,a=M(i,t);return(n=a.indicator).children??(n.children=A.createElement(ee,null)),{...a,components:{...a.components,label:v},size:r,label:S(e.label,{defaultProps:{size:`medium`,...a.label},elementType:v})}},M=(e,t)=>{e=k(e,{supportsLabelFor:!0,supportsRequired:!0});let{checked:n,defaultChecked:r,disabled:i,disabledFocusable:o=!1,labelPosition:s=`after`,onChange:l,required:u}=e,d=f({props:e,primarySlotTagName:`input`,excludedPropNames:[`checked`,`defaultChecked`,`onChange`,`disabledFocusable`]}),p=b(`switch-`,d.primary.id),m=c(e.root,{defaultProps:{ref:x(),...d.root},elementType:`div`}),h=c(e.indicator,{defaultProps:{"aria-hidden":!0},elementType:`div`}),g=c(e.input,{defaultProps:{checked:n,defaultChecked:r,id:p,ref:t,role:`switch`,type:`checkbox`,...d.primary,disabled:i&&!o,...o&&{"aria-disabled":!0}},elementType:`input`});return g.onChange=a(g.onChange,e=>l?.(e,{checked:e.currentTarget.checked})),g.onClick=a(g.onClick,e=>{o&&e.preventDefault()}),g.onKeyDown=a(g.onKeyDown,e=>{o&&(e.key===` `||e.key===`Enter`)&&e.preventDefault()}),{disabledFocusable:o,labelPosition:s,components:{root:`div`,indicator:`div`,input:`input`,label:`label`},root:m,indicator:h,input:g,label:S(e.label,{defaultProps:{disabled:i||o,htmlFor:p,required:u},elementType:`label`})}},N=e=>{let{labelPosition:t}=e;return r(e.root,{children:[_(e.input,{}),t!==`after`&&e.label&&_(e.label,{}),_(e.indicator,{}),t===`after`&&e.label&&_(e.label,{})]})},P={root:`fui-Switch`,indicator:`fui-Switch__indicator`,input:`fui-Switch__input`,label:`fui-Switch__label`};P.root;var F=C(`r2i81i2`,`rofhmb8`,{r:[`.r2i81i2{align-items:flex-start;box-sizing:border-box;display:inline-flex;position:relative;}`,`.r2i81i2:focus{outline-style:none;}`,`.r2i81i2:focus-visible{outline-style:none;}`,`.r2i81i2[data-fui-focus-within]:focus-within{border-top-color:transparent;border-right-color:transparent;border-bottom-color:transparent;border-left-color:transparent;}`,`.r2i81i2[data-fui-focus-within]:focus-within::after{content:"";position:absolute;pointer-events:none;z-index:1;border:2px solid var(--colorStrokeFocus2);border-radius:var(--borderRadiusMedium);top:calc(2px * -1);right:calc(2px * -1);bottom:calc(2px * -1);left:calc(2px * -1);}`,`.rofhmb8{align-items:flex-start;box-sizing:border-box;display:inline-flex;position:relative;}`,`.rofhmb8:focus{outline-style:none;}`,`.rofhmb8:focus-visible{outline-style:none;}`,`.rofhmb8[data-fui-focus-within]:focus-within{border-top-color:transparent;border-left-color:transparent;border-bottom-color:transparent;border-right-color:transparent;}`,`.rofhmb8[data-fui-focus-within]:focus-within::after{content:"";position:absolute;pointer-events:none;z-index:1;border:2px solid var(--colorStrokeFocus2);border-radius:var(--borderRadiusMedium);top:calc(2px * -1);left:calc(2px * -1);bottom:calc(2px * -1);right:calc(2px * -1);}`],s:[`@media (forced-colors: active){.r2i81i2[data-fui-focus-within]:focus-within::after{border-top-color:Highlight;border-right-color:Highlight;border-bottom-color:Highlight;border-left-color:Highlight;}}`,`@media (forced-colors: active){.rofhmb8[data-fui-focus-within]:focus-within::after{border-top-color:Highlight;border-left-color:Highlight;border-bottom-color:Highlight;border-right-color:Highlight;}}`]}),I=o({vertical:{Beiy3e4:`f1vx9l62`}},{d:[`.f1vx9l62{flex-direction:column;}`]}),L=C(`r1c3hft5`,null,{r:[`.r1c3hft5{border-radius:var(--borderRadiusCircular);border:1px solid;line-height:0;box-sizing:border-box;fill:currentColor;flex-shrink:0;font-size:18px;height:20px;margin:var(--spacingVerticalS) var(--spacingHorizontalS);pointer-events:none;transition-duration:var(--durationNormal);transition-timing-function:var(--curveEasyEase);transition-property:background,border,color;width:40px;}`,`.r1c3hft5>*{transition-duration:var(--durationNormal);transition-timing-function:var(--curveEasyEase);transition-property:transform;}`],s:[`@media screen and (prefers-reduced-motion: reduce){.r1c3hft5{transition-duration:0.01ms;}}`,`@media (forced-colors: active){.r1c3hft5{color:CanvasText;}.r1c3hft5>i{forced-color-adjust:none;}}`,`@media screen and (prefers-reduced-motion: reduce){.r1c3hft5>*{transition-duration:0.01ms;}}`]}),R=o({labelAbove:{B6of3ja:`f1hu3pq6`},sizeSmall:{Be2twd7:`fses1vf`,Bqenvij:`fd461yt`,a9b677:`f1szoe96`}},{d:[`.f1hu3pq6{margin-top:0;}`,`.fses1vf{font-size:14px;}`,`.fd461yt{height:16px;}`,`.f1szoe96{width:32px;}`]}),z=C(`r12ojtgy`,`rhc0e9x`,{r:[`.r12ojtgy{box-sizing:border-box;cursor:pointer;height:100%;margin:0;opacity:0;position:absolute;width:calc(40px + 2 * var(--spacingHorizontalS));}`,`.r12ojtgy:checked~.fui-Switch__indicator>*{transform:translateX(20px);}`,`.r12ojtgy:disabled,.r12ojtgy[aria-disabled="true"]{cursor:default;}`,`.r12ojtgy:disabled~.fui-Switch__indicator,.r12ojtgy[aria-disabled="true"]~.fui-Switch__indicator{color:var(--colorNeutralForegroundDisabled);}`,`.r12ojtgy:disabled~.fui-Switch__label,.r12ojtgy[aria-disabled="true"]~.fui-Switch__label{cursor:default;color:var(--colorNeutralForegroundDisabled);}`,`.r12ojtgy:enabled:not(:checked):not([aria-disabled="true"])~.fui-Switch__indicator{color:var(--colorNeutralStrokeAccessible);border-color:var(--colorNeutralStrokeAccessible);}`,`.r12ojtgy:enabled:not(:checked):not([aria-disabled="true"])~.fui-Switch__label{color:var(--colorNeutralForeground1);}`,`.r12ojtgy:enabled:not(:checked):not([aria-disabled="true"]):hover~.fui-Switch__indicator{color:var(--colorNeutralStrokeAccessibleHover);border-color:var(--colorNeutralStrokeAccessibleHover);}`,`.r12ojtgy:enabled:not(:checked):not([aria-disabled="true"]):hover:active~.fui-Switch__indicator{color:var(--colorNeutralStrokeAccessiblePressed);border-color:var(--colorNeutralStrokeAccessiblePressed);}`,`.r12ojtgy:enabled:checked:not([aria-disabled="true"])~.fui-Switch__indicator{background-color:var(--colorCompoundBrandBackground);color:var(--colorNeutralForegroundInverted);border-color:var(--colorTransparentStroke);}`,`.r12ojtgy:enabled:checked:not([aria-disabled="true"]):hover~.fui-Switch__indicator{background-color:var(--colorCompoundBrandBackgroundHover);border-color:var(--colorTransparentStrokeInteractive);}`,`.r12ojtgy:enabled:checked:not([aria-disabled="true"]):hover:active~.fui-Switch__indicator{background-color:var(--colorCompoundBrandBackgroundPressed);border-color:var(--colorTransparentStrokeInteractive);}`,`.r12ojtgy:disabled:not(:checked)~.fui-Switch__indicator,.r12ojtgy[aria-disabled="true"]:not(:checked)~.fui-Switch__indicator{border-color:var(--colorNeutralStrokeDisabled);}`,`.r12ojtgy:disabled:checked~.fui-Switch__indicator,.r12ojtgy[aria-disabled="true"]:checked~.fui-Switch__indicator{background-color:var(--colorNeutralBackgroundDisabled);border-color:var(--colorTransparentStrokeDisabled);}`,`.rhc0e9x{box-sizing:border-box;cursor:pointer;height:100%;margin:0;opacity:0;position:absolute;width:calc(40px + 2 * var(--spacingHorizontalS));}`,`.rhc0e9x:checked~.fui-Switch__indicator>*{transform:translateX(-20px);}`,`.rhc0e9x:disabled,.rhc0e9x[aria-disabled="true"]{cursor:default;}`,`.rhc0e9x:disabled~.fui-Switch__indicator,.rhc0e9x[aria-disabled="true"]~.fui-Switch__indicator{color:var(--colorNeutralForegroundDisabled);}`,`.rhc0e9x:disabled~.fui-Switch__label,.rhc0e9x[aria-disabled="true"]~.fui-Switch__label{cursor:default;color:var(--colorNeutralForegroundDisabled);}`,`.rhc0e9x:enabled:not(:checked):not([aria-disabled="true"])~.fui-Switch__indicator{color:var(--colorNeutralStrokeAccessible);border-color:var(--colorNeutralStrokeAccessible);}`,`.rhc0e9x:enabled:not(:checked):not([aria-disabled="true"])~.fui-Switch__label{color:var(--colorNeutralForeground1);}`,`.rhc0e9x:enabled:not(:checked):not([aria-disabled="true"]):hover~.fui-Switch__indicator{color:var(--colorNeutralStrokeAccessibleHover);border-color:var(--colorNeutralStrokeAccessibleHover);}`,`.rhc0e9x:enabled:not(:checked):not([aria-disabled="true"]):hover:active~.fui-Switch__indicator{color:var(--colorNeutralStrokeAccessiblePressed);border-color:var(--colorNeutralStrokeAccessiblePressed);}`,`.rhc0e9x:enabled:checked:not([aria-disabled="true"])~.fui-Switch__indicator{background-color:var(--colorCompoundBrandBackground);color:var(--colorNeutralForegroundInverted);border-color:var(--colorTransparentStroke);}`,`.rhc0e9x:enabled:checked:not([aria-disabled="true"]):hover~.fui-Switch__indicator{background-color:var(--colorCompoundBrandBackgroundHover);border-color:var(--colorTransparentStrokeInteractive);}`,`.rhc0e9x:enabled:checked:not([aria-disabled="true"]):hover:active~.fui-Switch__indicator{background-color:var(--colorCompoundBrandBackgroundPressed);border-color:var(--colorTransparentStrokeInteractive);}`,`.rhc0e9x:disabled:not(:checked)~.fui-Switch__indicator,.rhc0e9x[aria-disabled="true"]:not(:checked)~.fui-Switch__indicator{border-color:var(--colorNeutralStrokeDisabled);}`,`.rhc0e9x:disabled:checked~.fui-Switch__indicator,.rhc0e9x[aria-disabled="true"]:checked~.fui-Switch__indicator{background-color:var(--colorNeutralBackgroundDisabled);border-color:var(--colorTransparentStrokeDisabled);}`],s:[`@media (forced-colors: active){.r12ojtgy:disabled~.fui-Switch__indicator,.r12ojtgy[aria-disabled="true"]~.fui-Switch__indicator{color:GrayText;border-color:GrayText;}.r12ojtgy:disabled~.fui-Switch__label,.r12ojtgy[aria-disabled="true"]~.fui-Switch__label{color:GrayText;}.r12ojtgy:hover{color:CanvasText;}.r12ojtgy:hover:active{color:CanvasText;}.r12ojtgy:enabled:checked:not([aria-disabled="true"]):hover~.fui-Switch__indicator{background-color:Highlight;color:Canvas;}.r12ojtgy:enabled:checked:not([aria-disabled="true"]):hover:active~.fui-Switch__indicator{background-color:Highlight;color:Canvas;}.r12ojtgy:enabled:checked:not([aria-disabled="true"])~.fui-Switch__indicator{background-color:Highlight;color:Canvas;}}`,`@media (forced-colors: active){.rhc0e9x:disabled~.fui-Switch__indicator,.rhc0e9x[aria-disabled="true"]~.fui-Switch__indicator{color:GrayText;border-color:GrayText;}.rhc0e9x:disabled~.fui-Switch__label,.rhc0e9x[aria-disabled="true"]~.fui-Switch__label{color:GrayText;}.rhc0e9x:hover{color:CanvasText;}.rhc0e9x:hover:active{color:CanvasText;}.rhc0e9x:enabled:checked:not([aria-disabled="true"]):hover~.fui-Switch__indicator{background-color:Highlight;color:Canvas;}.rhc0e9x:enabled:checked:not([aria-disabled="true"]):hover:active~.fui-Switch__indicator{background-color:Highlight;color:Canvas;}.rhc0e9x:enabled:checked:not([aria-disabled="true"])~.fui-Switch__indicator{background-color:Highlight;color:Canvas;}}`]}),B=o({before:{j35jbq:[`f1e31b4d`,`f1vgc2s3`],Bhzewxz:`f15twtuk`},after:{oyh7mz:[`f1vgc2s3`,`f1e31b4d`],Bhzewxz:`f15twtuk`},above:{B5kzvoi:`f1yab3r1`,Bqenvij:`f1aar7gd`,a9b677:`fly5x3f`},sizeSmall:{a9b677:`f83td6f`,oedwrj:[`f1t5zc5r`,`fmy58zi`]}},{d:[`.f1e31b4d{right:0;}`,`.f1vgc2s3{left:0;}`,`.f15twtuk{top:0;}`,`.f1yab3r1{bottom:0;}`,`.f1aar7gd{height:calc(20px + var(--spacingVerticalS));}`,`.fly5x3f{width:100%;}`,`.f83td6f{width:calc(32px + 2 * var(--spacingHorizontalS));}`,`.f1t5zc5r:checked~.fui-Switch__indicator>*{transform:translateX(16px);}`,`.fmy58zi:checked~.fui-Switch__indicator>*{transform:translateX(-16px);}`]}),V=o({base:{Bceei9c:`f1k6fduh`,jrapky:`f49ad5g`,B6of3ja:`f1xlvstr`,Byoj8tv:0,uwmqm3:0,z189sj:0,z8tnut:0,B0ocmuz:`f1f5q0n8`},sizeSmall:{Be2twd7:`fy9rknc`,Bg96gwp:`fwrc4pm`,jrapky:`f1suqah5`,B6of3ja:`f26bnac`},above:{z8tnut:`f1ywm7hm`,Byoj8tv:`f14wxoun`,a9b677:`fly5x3f`},after:{uwmqm3:[`fruq291`,`f7x41pl`]},before:{z189sj:[`f7x41pl`,`fruq291`]}},{d:[`.f1k6fduh{cursor:pointer;}`,`.f49ad5g{margin-bottom:calc((20px - var(--lineHeightBase300)) / 2);}`,`.f1xlvstr{margin-top:calc((20px - var(--lineHeightBase300)) / 2);}`,[`.f1f5q0n8{padding:var(--spacingVerticalS) var(--spacingHorizontalS);}`,{p:-1}],`.fy9rknc{font-size:var(--fontSizeBase200);}`,`.fwrc4pm{line-height:var(--lineHeightBase200);}`,`.f1suqah5{margin-bottom:calc((16px - var(--lineHeightBase200)) / 2);}`,`.f26bnac{margin-top:calc((16px - var(--lineHeightBase200)) / 2);}`,`.f1ywm7hm{padding-top:var(--spacingVerticalXS);}`,`.f14wxoun{padding-bottom:var(--spacingVerticalXS);}`,`.fly5x3f{width:100%;}`,`.fruq291{padding-left:var(--spacingHorizontalXS);}`,`.f7x41pl{padding-right:var(--spacingHorizontalXS);}`]}),H=e=>{let t=F(),n=I(),r=L(),a=R(),o=z(),s=B(),c=V(),{label:l,labelPosition:u,size:d}=e;return e.root.className=i(P.root,t,u===`above`&&n.vertical,e.root.className),e.indicator.className=i(P.indicator,r,l&&u===`above`&&a.labelAbove,d===`small`&&a.sizeSmall,e.indicator.className),e.input.className=i(P.input,o,l&&s[u],d===`small`&&s.sizeSmall,e.input.className),e.label&&(e.label.className=i(P.label,c.base,c[u],d===`small`&&c.sizeSmall,e.label.className)),e},U=A.forwardRef((e,t)=>{let n=j(e,t);return H(n),d(`useSwitchStyles_unstable`)(n),N(n)});U.displayName=`Switch`;var W=`## 更新日志

- **2026年7月** — 新增战争工艺与末地科技适配版附属插件

---

## 未来企划

- **2026年7月–9月** — 称号系统平衡性调整，更多项目持续跟进中`,G=`# 4U4N 无规则生存服务器 — 服务条款

> 最后更新日期：2026年
> 登录即表示您已阅读、理解并同意本条款的全部内容。

---

## 第一章：账号安全与责任

### 1.1 账号安全提醒

在4U4N服务器中，您的游戏账号是您最宝贵的资产。为了保障您的账号安全，我们强烈建议：

- **定期更换强密码**，避免使用生日、123456等易被猜解的密码
- **及时保存并记忆密码**，切勿将密码透露给他人
- **谨慎保管账号信息**，因个人疏忽导致的账号丢失由玩家自行承担责任

### 1.2 服务器安全措施

服务器已部署多层次安全防护体系：

- **登录保护**：多次密码错误将触发临时封禁机制，阻断爆破攻击
- **二步验证（2FA）**：高度关注账户安全的玩家，建议在登录池使用 \`/2fa\` 命令开启动态二步验证

### 1.3 密码遗忘与账号找回

> ⚠️ **重要声明**：出于安全考虑，服务器已**停止**为玩家直接重置密码。若您遗忘密码或账号被盗，请按以下流程申请安全重置。

#### 申请条件

申请重置密码前，请确保您的账号**在过去30天内未被成功登录**。

#### 申请流程

请准备一份**手写保证书**（需包含以下全部内容），并拍摄照片提交审核：

1. **玩家信息**：填写您的游戏名（如有小号请一并列出）
2. **所有权证明**：提供可验证的账户归属证据，如基地样貌、基地数量、基地传送点名称等信息
3. **丢失原因**：详细描述账号丢失的经过，并说明未来将如何加强安全防护
4. **新密码**：写明您希望重置为的新密码
5. **签署信息**：在保证书末尾签署**真实姓名**及**日期**

#### 提交方式

1. 将保证书从**正面**及**两个不同角度**拍摄照片（共三张）
2. 发送至邮箱：**Feedback@4u4n.fun**
3. 邮件标题格式：**\`<玩家名>申请重置密码\`**
4. 邮件内容请附上三张保证书照片

#### 审理周期

我们将在收到邮件后的 **7个工作日内** 完成审理并为您重置密码。

> ⚠️ 请注意：若提交内容不符合规范、信息虚假，或未按流程申请，我们**不会受理**您的申请。

---

## 第二章：服务器管理制度

### 2.1 公益性质声明

4U4N 服务器为**纯公益服务器**，不存在任何形式的贿赂及特权行为。

- 若发现任何协管、公职人员存在不当行为，请立即通过私信举报
- 我们将严肃处理每一起举报，维护公平公正的游戏环境

### 2.2 责任边界声明

本服务器为无规则玩法，服务器任何公职人员（包括管理人员、服主）**没有任何义务或责任**来管理人权纠纷。

- 我们不会受理关于玩家纠纷的任何举报
- 如造成不必要的麻烦，由玩家**自行承担**

### 2.3 聊天内容与举报管理

鉴于服务器已上架纯净屏蔽公屏系统，且服务器本质为无规则玩法：

- 我们**不会受理**任何有关违规聊天内容的举报以及私信
- 若因此类问题频繁干扰服务器公职人员正常休息和工作，将按照轻重严肃处理
- 严重情况下，我们有权对违规玩家**提起法律诉讼**

### 2.4 公职人员执行权利

在与服务器公职人员沟通时，请遵守以下原则：

- 请勿以任何理由或道德绑架方式干扰服务器公职人员执行权利
- 我们尊重人权，也尊重一律平等
- 请不要以任何特权（包括但不限于富豪、未成年人、其他特殊人群）或身份地位进行沟通
- 违反者**后果自负**

### 2.5 漏洞报告规则

服务器禁止利用任何漏洞。若发现存在重大漏洞或 BUG 等重大服务器事项：

- 请及时通过 QQ 等交流软件上报
- 若发现私自利用漏洞，我们有权**封禁您的账户**

### 2.6 反馈与求助指南

由于服主个人原因，日常可能无法及时处理服务器相关内容：

- **紧急事项**（重大漏洞、BUG等）：请通过邮件详细描述
- **普通咨询**：请在**周末或晚间**进行求助
- **注意事项**：请勿频繁骚扰，否则后果由玩家自行承担
- 服主有权对违规玩家行为进行处置

### 2.7 造谣与诽谤禁止

任何玩家不得以任何形式（包括但不限于文字、图片、视频等内容），在服务器内或社交媒体平台上，对服务器管理团队及工作人员进行诋毁、造谣或恶意诽谤。

- **适用范围**：本条款涵盖服务器内聊天、QQ群、微信、B站、贴吧及其他所有公开或私密的社交平台
- **法律后果**：若违反本条并造成严重后果（包括但不限于对他人造成严重心理伤害、名誉损害等），将依照《中华人民共和国刑法》及《中华人民共和国民法典》相关规定依法追究法律责任
- **配合调查**：服务器管理团队将全力配合司法机关，提供相关日志及证据材料

### 2.8 最终声明

> 以上条款为最后一次重申。**不配合者请自行退出**，否则出现违规后的后果及法律责任由玩家本人自行承担。

---

## 附则

- 本条款最终解释权归 4U4N 服务器管理团队所有
- 更多详细信息请加入官方QQ群：**1104679773或758633338** 了解
- 如有疑问，请通过邮件联系：**Feedback@4u4n.fun**

---

*感谢您选择 4U4N 无规则生存服务器，祝您游戏愉快！*

*— StarCraft Network*`,K=`# 4U4N Anarchy Survival Server — Terms of Service

> Last updated: 2026
> By logging in, you confirm that you have read, understood, and agreed to all terms below.

---

## Chapter 1: Account Security & Responsibilities

### 1.1 Account Security Reminder

Your game account is your most valuable asset on the 4U4N server. To keep it safe, we strongly recommend:

- **Change your password regularly** — avoid weak passwords like "123456" or your birthday
- **Memorize your password** and never share it with anyone
- **Protect your account information** — you are responsible for losses caused by negligence

### 1.2 Server Security Measures

The server has deployed multiple layers of security:

- **Login Protection**: Repeated failed login attempts will trigger a temporary ban to block brute-force attacks
- **Two-Factor Authentication (2FA)**: Security-conscious players can enable 2FA in the login pool using \`/2fa\`

### 1.3 Forgotten Passwords & Account Recovery

> ⚠️ **Important**: For security reasons, the server has **stopped** directly resetting passwords for players. If you forget your password or your account is compromised, please follow the procedure below.

#### Eligibility

Your account must **not have been successfully logged into within the past 30 days** to qualify for a reset.

#### Application Process

Prepare a **handwritten guarantee letter** (must include all of the following) and submit photos for review:

1. **Player Info**: Provide your in-game name (list any alt accounts as well)
2. **Proof of Ownership**: Provide verifiable evidence of account ownership, such as base appearance, number of bases, warp point names, etc.
3. **Reason for Loss**: Describe in detail how the account was lost and how you plan to improve security going forward
4. **New Password**: Specify the new password you wish to set
5. **Signature**: Sign the letter with your **real name** and **date**

#### Submission

1. Photograph the guarantee letter from **three different angles** (front + two sides)
2. Send to: **Feedback@4u4n.fun**
3. Email subject format: **\`<PlayerName> Password Reset Request\`**
4. Attach all three photos

#### Processing Time

We will process your request within **7 business days** of receiving the email.

> ⚠️ Note: If your submission does not meet the requirements, contains false information, or does not follow the procedure, your application **will not be processed**.

---

## Chapter 2: Server Management Policies

### 2.1 Non-Profit Declaration

The 4U4N server is a **purely non-profit** server. There are no forms of bribery or privileged treatment.

- Report any misconduct by staff or moderators via private message immediately
- We will take every report seriously to maintain a fair and just gaming environment

### 2.2 Liability Boundaries

This is a no-rules server. No server staff (including management and owners) have **any obligation or responsibility** to intervene in human rights disputes between players.

- We will **not accept** any reports regarding player disputes
- Any resulting consequences are the **sole responsibility** of the players involved

### 2.3 Chat Content & Report Management

Given the server has deployed a clean public-chat filter and operates as a no-rules environment:

- We **will not accept** any reports or private messages regarding chat content violations
- If such issues repeatedly disrupt staff rest and work, penalties will be applied based on severity
- In serious cases, we reserve the right to **pursue legal action** against offending players

### 2.4 Staff Enforcement Rights

When communicating with server staff, please observe the following:

- Do not interfere with staff exercising their rights under any pretext or moral coercion
- We respect human rights and uphold equality for all
- Do not attempt to negotiate using any privileged status (including but not limited to: wealth, minors, or other special groups)
- Violators bear their **own consequences**

### 2.5 Vulnerability Reporting

Exploiting any vulnerability is strictly prohibited. If you discover a major exploit, bug, or other critical server issue:

- Please report it promptly via QQ or other communication software
- If found exploiting vulnerabilities privately, we reserve the right to **ban your account**

### 2.6 Feedback & Help Guide

Due to the owner's personal circumstances, server-related matters may not be handled promptly on a daily basis:

- **Urgent matters** (major exploits, bugs, etc.): Please describe in detail via email
- **General inquiries**: Please seek help on **weekends or evenings**
- **Important**: Do not harass staff repeatedly — consequences are the player's own responsibility
- The owner reserves the right to take action against offending players

### 2.7 Prohibition of Defamation and Rumors

No player shall, in any form (including but not limited to text, images, videos, etc.), defame, spread rumors about, or maliciously slander the server management team or staff members, whether within the server or on social media platforms.

- **Scope**: This clause covers in-server chat, QQ groups, WeChat, Bilibili, Tieba, and all other public or private social platforms
- **Legal Consequences**: If a violation of this clause results in serious consequences (including but not limited to severe psychological harm, reputational damage, etc.), legal liability shall be pursued in accordance with the relevant provisions of the Criminal Law of the People's Republic of China and the Civil Code of the People's Republic of China
- **Cooperation with Investigation**: The server management team will fully cooperate with judicial authorities and provide relevant logs and evidence materials

### 2.8 Final Statement

> The above terms are reiterated for the last time. **Those who do not comply should leave voluntarily.** Otherwise, consequences and legal liability arising from violations shall be borne solely by the player.

---

## Appendix

- The final interpretation of these terms belongs to the 4U4N Server management team
- For more details, join the official QQ group: **1104679773 or 758633338**
- For questions, contact: **Feedback@4u4n.fun**

---

*Thank you for choosing 4U4N Anarchy Survival Server. Enjoy your stay!*

*— StarCraft Network*`,q=`## 协管守则

> 最后更新：2026年4月11日

### 一、总则

协管员作为服务器的协助管理人员，应当以身作则，维护服务器的公平与秩序。以下守则适用于全体协管员，违反将视情节轻重予以警告、停职或撤销权限。

---

### 二、具体守则

**第一条 · 公正履职**
协管行事应秉持公平公正原则，不得在公务中掺杂任何个人情绪或主观好恶。

**第二条 · 权限规范**
协管不得利用职务特权从事与公务无关的活动，严禁使用协管权限处理私人事务。

**第三条 · 信息保密**
协管不得以任何形式泄露玩家的坐标、基地坐标及其他游戏敏感数据。

**第四条 · 中立立场**
协管不得加入任何阵营或组织，不得与任何玩家建立合作关系，始终保持中立。

**第五条 · 维护平衡**
协管不得干扰游戏平衡与公平性，更不得危害服务器安全。

**第六条 · 证据先行**
协管处理事务应基于客观证据，不得凭空臆断；在无充分把握前，不得轻易作出判断。

**第七条 · 身份管理**
协管不得泄露、炫耀或暗示自身拥有的任何特权，不得公开声明协管身份，严禁泄露管理组内部信息。

**第八条 · 权限边界**
协管不得在管理职责范围之外干预玩家行为。

**第九条 · 禁止胁迫**
协管不得威胁或强制无违规行为的玩家做任何事。

**第十条 · 违规处理**
违反以上任一条款，管理组有权立即撤销其协管权限。

---

### 三、附则

- 本守则最终解释权归 4U4N 服务器管理团队所有
- 申请协管请联系管理组进行审核（邮箱：Feedback@4u4n.fun）`,J=`## Moderator Code of Conduct

> Last updated: April 11, 2026

### I. General Provisions

Moderators, as assistant management staff, shall lead by example and uphold fairness and order on the server. The following rules apply to all moderators. Violations may result in warnings, suspension, or revocation of privileges depending on severity.

---

### II. Specific Rules

**Article 1 · Impartial Duty**
Moderators shall act with fairness and impartiality, and must not let personal emotions or bias influence official duties.

**Article 2 · Permission Standards**
Moderators shall not use their privileges for activities unrelated to official duties. Using moderator permissions for private matters is strictly prohibited.

**Article 3 · Information Confidentiality**
Moderators shall not disclose player coordinates, base locations, or any other sensitive game data in any form.

**Article 4 · Neutral Stance**
Moderators shall not join any faction or organization, nor establish cooperative relationships with any player. Maintain neutrality at all times.

**Article 5 · Preserving Balance**
Moderators shall not disrupt game balance or fairness, and must not compromise server security.

**Article 6 · Evidence First**
Moderators shall base their actions on objective evidence and must not speculate without grounds. Do not make judgments without sufficient certainty.

**Article 7 · Identity Management**
Moderators shall not disclose, flaunt, or imply any privileges they possess. Do not publicly declare your moderator status. Leaking internal management information is strictly forbidden.

**Article 8 · Authority Boundaries**
Moderators shall not intervene in player behavior beyond their scope of management responsibilities.

**Article 9 · No Coercion**
Moderators shall not threaten or force any player who has not violated rules to do anything.

**Article 10 · Violation Consequences**
Violation of any of the above articles grants the management team the right to immediately revoke moderator privileges.

---

### III. Appendix

- Final interpretation of this code belongs to the 4U4N server management team
- To apply as a moderator, contact the management team for review (email: Feedback@4u4n.fun)`,Y=`## 起床战争违规申诉

> 最后更新：2026年7月

---

### 一、协议核心逻辑

本申诉协议基于现代网络安全"零信任架构"设计，旨在通过标准化的取证流程，确保申诉的客观性与公正性。核心逻辑包含以下三大支柱：

**1.1 零信任原则**
管理端默认不信任任何口头解释、非结构化截图或未经校验的日志文件。所有申诉必须基于"可验证、可追溯、不可篡改"的原始数据与行为记录。

**1.2 证据链闭环**
申诉材料必须构成完整的逻辑闭环，覆盖从"启动前"到"被踢出后"的全生命周期：
- **初始状态固化**：证明启动游戏时模组列表的纯净性
- **运行时审计**：证明游戏运行期间无内存注入或异常类名
- **事后保全**：证明日志文件在提交前未被修改
- **物理层验证**：证明操作者为真人，且无硬件宏或虚拟摄像头欺骗

**1.3 成本博弈机制**
本流程旨在通过标准化的技术手段，极大提高作弊者伪造证据的成本，同时为被误封的真实玩家提供一条清晰、可执行的自证路径。

---

### 二、详细取证流程规范

申诉人需严格按照以下步骤进行操作，任何步骤的缺失或违规均可能导致申诉被驳回。

**2.1 准备工作**
- **工具下载**：下载并解压官方提供的《哈希校验工具》及《OBS录制预设》
- **时间同步**：确保电脑系统时间、手机时间、游戏内时间三者完全一致（误差不得超过1秒）
- **环境清理**：关闭所有非必要后台程序（如QQ、微信、Discord等），防止弹窗干扰桌面录制

**2.2 桌面录制与模组列表展示**
- 启动 OBS，加载官方预设，确保录制范围为整个桌面（非游戏窗口）
- 开始录制，鼠标清晰指向桌面右下角，停留3秒以展示系统时间
- 打开游戏启动器，进入版本设置，一镜到底展示 \`mods\` 文件夹内的所有文件
- 滚动鼠标滚轮，确保所有模组文件名清晰可见，不得剪辑或加速
- 直接点击启动游戏，保持 OBS 持续录制，不得切出桌面

**2.3 游戏内运行时审计**
- 进入游戏后，立即调出模组自带的类名/UI展示界面（禁止使用控制台指令）
- 在界面中停留5秒，确保关键数据清晰可见
- 正常进行游戏，直至被反作弊系统踢出或管理员封禁
- 被踢出后，不要关闭游戏，直接按 \`Alt+Tab\` 切回桌面（OBS 需持续录制切屏过程）

**2.4 日志保全与哈希计算**
- 在桌面录屏中，打开 \`.minecraft/logs\` 文件夹
- 找到最新的 \`latest.log\` 文件，将其拖入已打开的《哈希校验工具》窗口
- 等待哈希值生成，鼠标指向结果停留3秒
- 停止 OBS 录制，保存视频文件

> **注意**：对于OBS录制的视频文件，也建议使用同样的哈希校验工具计算哈希值，以确保证据视频的完整性和未被篡改。

**2.5 手部双录与时间戳对齐**
- 使用手机或独立摄像头，从侧后方45度角拍摄手部及键盘鼠标操作
- 录制内容必须包含：启动游戏、游戏内操作、被踢出后的切屏及哈希计算全过程
- 视频开头需清晰拍摄手机/电脑屏幕上的时间，用于与 OBS 录屏进行毫秒级时间戳对齐
- 禁止使用虚拟摄像头，禁止后期剪辑

---

### 三、申诉邮件标准模板

完成取证后，请通过电子邮件提交申诉，严禁使用聊天软件发送零散文件。

**3.1 邮件主题格式**
\`【起床战争申诉】账号：[游戏ID] - 违规类型：[如：疑似连点器] - 日期：[YYYY-MM-DD]\`

**3.2 邮件正文模板**
尊敬的 4U4N 管理团队：
您好！

本人账号 [游戏ID] 于 [被封禁时间] 被判定为 [违规类型]。
本人郑重声明：在此时间段内绝无任何作弊行为。

为配合服务器"零信任"安全审查，本人已严格按照《终极自证协议》完成全套取证，
现提交以下证据，请予以核查：

1. 桌面录屏：包含模组列表展示、启动过程、游戏内UI展示、切屏及哈希计算全过程
2. 哈希校验结果：latest.log 的 MD5/SHA256 值为：[填写哈希值]
3. 手部双录视频：已包含时间戳，可与桌面录屏对齐
4. 原始日志文件：latest.log（未做任何修改）

本人承诺以上材料均为原始、未篡改文件，并愿意接受管理团队的交叉比对与技术审计。
如确系本人操作失误或硬件故障，本人愿意接受服务器的最终裁决。

感谢查阅！

申诉人：[真实姓名/常用昵称]
联系方式：[QQ/微信]
提交时间：[YYYY-MM-DD HH:MM]

**3.3 附件命名规范**
请严格遵守以下命名格式，否则视为无效申诉：
- \`附件1_[游戏ID]_桌面录屏.mp4\`
- \`附件2_[游戏ID]_手部双录.mp4\`
- \`附件3_[游戏ID]_latest.log\`
- \`附件4_[游戏ID]_哈希计算结果.txt\`（可选，若正文已写可不传）

---

### 四、工具使用指南说明

**4.1 哈希校验工具**
- **用途**：计算文件的"数字指纹"，确保日志文件未被篡改
- **操作**：解压后直接运行，将 \`latest.log\` 拖入窗口，复制生成的字符串即可
- **注意**：请勿修改工具内的任何配置文件

**4.2 OBS 录制预设**
- **用途**：确保录制范围、帧率、编码器符合审核标准
- **操作**：在 OBS 中点击"配置文件" → "导入"，选择官方提供的 \`.json\` 预设文件
- **检查**：导入后请确认"来源"中已包含"显示器采集"及"窗口采集（哈希工具）"

**4.3 常见问题**
- **Q: 视频时间戳对不上怎么办？**
  A: 重新录制。时间戳对齐是核心审核标准，无法通过后期调整。
- **Q: 模组没有UI展示界面怎么办？**
  A: 请在邮件中说明具体模组名称，管理端将提供替代方案或豁免该条款。
- **Q: 日志文件找不到？**
  A: 检查是否开启了"隐藏已知文件扩展名"，或确认游戏是否成功写入日志。

> **⚠ 重要提示**：一般在3-7个工作日内完成审核，每次申诉至少间隔3天；连续申诉5次后每次被封禁或踢出，降低申诉优先级并降低可信度；造伪证的且后台有多次检测记录的酌情增加惩罚并停止处理其申诉；证据不全者打回；乱发信息或含有侮辱、威胁性语言的，屏蔽并不予受理。若包含明确对管理组、其他正常玩家的人身攻击，或威胁服务器安全的，将不予处理，加强惩罚，严重者可提起警告或刑事诉讼。

---

> 最终解释权归 4U4N 管理团队所有。本协议自发布之日起生效，所有申诉均以此版本为准。`,X=`## BedWars Violation Appeal

> Last updated: July 2026

---

### I. Core Logic of the Protocol

This appeal protocol is designed based on the modern cybersecurity "Zero Trust Architecture," aiming to ensure objectivity and fairness through standardized evidence collection procedures. The core logic consists of the following three pillars:

**1.1 Zero Trust Principle**
The management side does not trust any verbal explanations, unstructured screenshots, or unverified log files by default. All appeals must be based on "verifiable, traceable, and tamper-proof" raw data and behavioral records.

**1.2 Evidence Chain Closure**
Appeal materials must form a complete logical closed loop, covering the full lifecycle from "before launch" to "after being kicked":
- **Initial State Freeze**: Prove the purity of the mod list at game launch
- **Runtime Audit**: Prove no memory injection or anomalous class names during gameplay
- **Post-Event Preservation**: Prove log files were not modified before submission
- **Physical Layer Verification**: Prove the operator is a real person, with no hardware macros or virtual camera deception

**1.3 Cost Game Mechanism**
This process aims to dramatically increase the cost of evidence forgery for cheaters through standardized technical means, while providing a clear and actionable self-verification path for genuinely false-banned players.

---

### II. Detailed Evidence Collection Process

The appellant must strictly follow the steps below. Any missing step or violation may result in the appeal being rejected.

**2.1 Preparation**
- **Tool Download**: Download and extract the official "Hash Verification Tool" and "OBS Recording Preset"
- **Time Synchronization**: Ensure the computer system time, phone time, and in-game time are fully consistent (error must not exceed 1 second)
- **Environment Cleanup**: Close all non-essential background programs (such as QQ, WeChat, Discord, etc.) to prevent pop-ups from disturbing desktop recording

**2.2 Desktop Recording & Mod List Display**
- Launch OBS, load the official preset, and ensure the recording range is the entire desktop (not just the game window)
- Start recording, clearly point the mouse to the bottom-right corner of the desktop and hold for 3 seconds to show the system time
- Open the game launcher, enter version settings, and show all files in the \`mods\` folder in one continuous shot
- Scroll the mouse wheel to ensure all mod filenames are clearly visible — no editing or speeding up
- Click to launch the game directly, keep OBS recording continuously, and do not switch out of the desktop

**2.3 In-Game Runtime Audit**
- Once in-game, immediately bring up the mod's built-in class name/UI display interface (console commands are prohibited)
- Stay on the interface for 5 seconds to ensure key data is clearly visible
- Play the game normally until kicked by the anti-cheat system or banned by an admin
- After being kicked, do not close the game — press \`Alt+Tab\` to switch back to the desktop (OBS must continue recording the switching process)

**2.4 Log Preservation & Hash Calculation**
- In the desktop recording, open the \`.minecraft/logs\` folder
- Find the latest \`latest.log\` file and drag it into the opened "Hash Verification Tool" window
- Wait for the hash value to generate, point the mouse at the result and hold for 3 seconds
- Stop OBS recording and save the video file

> **Note**: It is also recommended to use the same hash verification tool to calculate the hash value of the OBS-recorded video file, to ensure the integrity and authenticity of the evidence video.

**2.5 Hand Recording & Timestamp Alignment**
- Use a phone or standalone camera to film your hands and keyboard/mouse operations from a 45-degree angle from the side-rear
- The recording must include: game launch, in-game operations, screen switching after being kicked, and the full hash calculation process
- The beginning of the video must clearly capture the time on the phone/computer screen for millisecond-level timestamp alignment with the OBS recording
- Virtual cameras are prohibited; post-production editing is prohibited

---

### III. Appeal Email Standard Template

After completing evidence collection, please submit your appeal via email. Sending scattered files through chat software is strictly prohibited.

**3.1 Email Subject Format**
\`[BedWars Appeal] Account: [GameID] - Violation Type: [e.g., Suspected Auto-Clicker] - Date: [YYYY-MM-DD]\`

**3.2 Email Body Template**
Dear 4U4N Management Team,
Hello!

My account [GameID] was determined to have committed [Violation Type]
on [Ban Time]. I solemnly declare: I did not engage in any cheating
behavior during this period.

To cooperate with the server's "Zero Trust" security review, I have
completed the full evidence collection in strict accordance with the
"Ultimate Self-Verification Protocol." I hereby submit the following
evidence for your review:

1. Desktop Recording: Includes mod list display, launch process,
   in-game UI display, screen switching, and hash calculation
2. Hash Verification Result: MD5/SHA256 value of latest.log: [Enter Hash]
3. Hand Recording Video: Includes timestamps for alignment with desktop recording
4. Original Log File: latest.log (unmodified)

I promise that all of the above materials are original and unmodified
files, and I am willing to accept cross-comparison and technical
auditing by the management team. If it is indeed my operational error
or hardware failure, I am willing to accept the server's final ruling.

Thank you for your review!

Appellant: [Real Name / Common Nickname]
Contact: [QQ / WeChat]
Submission Time: [YYYY-MM-DD HH:MM]

**3.3 Attachment Naming Convention**
Please strictly follow the naming format below, otherwise the appeal will be considered invalid:
- \`Attachment1_[GameID]_Desktop_Recording.mp4\`
- \`Attachment2_[GameID]_Hand_Recording.mp4\`
- \`Attachment3_[GameID]_latest.log\`
- \`Attachment4_[GameID]_Hash_Result.txt\` (optional; not required if already included in the email body)

---

### IV. Tool Usage Guide

**4.1 Hash Verification Tool**
- **Purpose**: Calculate the "digital fingerprint" of a file to ensure log files have not been tampered with
- **Operation**: Run directly after extraction, drag \`latest.log\` into the window, and copy the generated string
- **Note**: Do not modify any configuration files within the tool

**4.2 OBS Recording Preset**
- **Purpose**: Ensure recording range, frame rate, and encoder meet review standards
- **Operation**: In OBS, click "Profile" → "Import" and select the official \`.json\` preset file
- **Check**: After import, confirm that "Sources" includes "Display Capture" and "Window Capture (Hash Tool)"

**4.3 FAQ**
- **Q: What if the video timestamps don't match?**
  A: Re-record. Timestamp alignment is a core review standard and cannot be fixed through post-processing.
- **Q: What if the mod doesn't have a UI display interface?**
  A: Please specify the mod name in your email, and the management side will provide an alternative or waive that provision.
- **Q: Can't find the log file?**
  A: Check if "Hide known file extensions" is enabled, or confirm whether the game successfully wrote the log.

> **⚠ Important Notice**: Reviews are generally completed within 3-7 business days. Each appeal must be at least 3 days apart. After 5 consecutive appeals, each subsequent ban/kick will lower appeal priority and reduce credibility. Those who forge evidence with multiple detection records in the backend will face increased penalties and have their appeals suspended. Appeals with incomplete evidence will be rejected. Messages containing spam or insulting/threatening language will be blocked and not processed. If the content includes explicit personal attacks against the management team or other legitimate players, or threatens server security, it will not be processed, penalties will be increased, and severe cases may result in warnings or criminal proceedings.

---

> Final interpretation rights belong to the 4U4N Management Team. This protocol takes effect from the date of publication, and all appeals shall be based on this version.`,Z=e(n(),1),Q=t({layout:{display:`grid`,gridTemplateColumns:`220px minmax(0, 1fr)`,gap:`32px`,maxWidth:`1200px`,margin:`0 auto`,padding:`32px clamp(16px, 4vw, 24px)`,"@media (max-width: 900px)":{gridTemplateColumns:`1fr`,gap:`16px`}},sidebar:{position:`sticky`,top:`88px`,alignSelf:`start`,display:`flex`,flexDirection:`column`,gap:`2px`,"@media (max-width: 900px)":{position:`static`,flexDirection:`row`,flexWrap:`wrap`}},toc:{justifyContent:`flex-start`,color:s.colorNeutralForeground2},tocActive:{backgroundColor:s.colorNeutralBackground1Selected,color:s.colorNeutralForeground1Selected},main:{minWidth:0},section:{padding:`24px`,marginBottom:`24px`,scrollMarginTop:`88px`},badge:{fontSize:`12px`,fontWeight:600,color:s.colorBrandForeground1},title:{fontSize:`24px`,fontWeight:700,color:s.colorNeutralForeground1,margin:`4px 0`},subtitle:{fontSize:`13px`,color:s.colorNeutralForeground3,marginBottom:`20px`},toolbar:{display:`flex`,justifyContent:`flex-end`,marginBottom:`16px`},cmdGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(240px, 1fr))`,gap:`8px`},cmdRow:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`8px`,padding:`10px 12px`,borderBottom:`1px solid ${s.colorNeutralStroke2}`},mono:{fontFamily:`Consolas, monospace`,fontSize:`14px`,color:s.colorNeutralForeground1},muted:{fontSize:`12px`,color:s.colorNeutralForeground3},downloads:{display:`flex`,flexWrap:`wrap`,gap:`8px`,marginBottom:`20px`}}),$=[{id:`announcement`,label:`公告`},{id:`updates`,label:`更新内容`},{id:`help`,label:`帮助`},{id:`moderator`,label:`协管守则`},{id:`appeal`,label:`违规申诉`},{id:`terms`,label:`服务条款`}];function te({english:e}){let t=Q(),[n,r]=(0,A.useState)(`0`),i=[`基础指令`,`特殊指令`,`机器人指令`];return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(g,{selectedValue:n,onTabSelect:(e,t)=>r(t.value),children:O.map((e,t)=>(0,Z.jsx)(l,{value:String(t),children:i[t]},t))}),(0,Z.jsx)(`div`,{className:t.cmdGrid,style:{marginTop:`16px`},children:(O[Number(n)]?.cmds??[]).map(r=>(0,Z.jsxs)(`div`,{className:t.cmdRow,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(p,{weight:`semibold`,className:t.mono,children:e&&r.cmdEn?r.cmdEn:r.cmd}),(0,Z.jsx)(`div`,{className:t.muted,children:r.desc})]}),(0,Z.jsx)(y,{value:r.cmd.split(` `)[0],label:`复制指令`})]},`${n}-${r.cmd}`))})]})}function ne(){let e=Q(),[t,n]=(0,A.useState)(!1),[r,a]=(0,A.useState)(`announcement`);(0,A.useEffect)(()=>{let e=window.location.hash.slice(1);e&&$.some(t=>t.id===e)&&window.setTimeout(()=>document.getElementById(e)?.scrollIntoView(),80)},[]),(0,A.useEffect)(()=>{let e=new IntersectionObserver(e=>{let t=e.filter(e=>e.isIntersecting).sort((e,t)=>t.intersectionRatio-e.intersectionRatio);t[0]&&a(t[0].target.id)},{rootMargin:`-80px 0px -60% 0px`,threshold:[0,.25,.5]});return $.forEach(t=>{let n=document.getElementById(t.id);n&&e.observe(n)}),()=>e.disconnect()},[]);let o=(0,A.useMemo)(()=>({terms:t?K:G,moderator:t?J:q,appeal:t?X:Y}),[t]);return(0,Z.jsxs)(`div`,{className:e.layout,children:[(0,Z.jsx)(`aside`,{className:e.sidebar,"aria-label":`文档目录`,children:$.map(t=>(0,Z.jsx)(u,{appearance:`transparent`,size:`small`,className:r===t.id?i(e.toc,e.tocActive):e.toc,onClick:()=>document.getElementById(t.id)?.scrollIntoView({behavior:`smooth`}),children:t.label},t.id))}),(0,Z.jsxs)(`main`,{className:e.main,children:[(0,Z.jsx)(`div`,{className:e.toolbar,children:(0,Z.jsx)(U,{label:`English`,checked:t,onChange:(e,t)=>n(t.checked)})}),(0,Z.jsxs)(h,{className:e.section,id:`announcement`,children:[(0,Z.jsx)(p,{className:e.badge,children:`服务器公告`}),(0,Z.jsx)(p,{className:e.title,children:`游戏公告`}),(0,Z.jsx)(p,{className:e.subtitle,children:`来自 StarCraft Network 的最新通知与规则`}),(0,Z.jsx)(D,{source:E})]}),(0,Z.jsxs)(h,{className:e.section,id:`updates`,children:[(0,Z.jsx)(p,{className:e.badge,children:`更新日志`}),(0,Z.jsx)(p,{className:e.title,children:`更新内容`}),(0,Z.jsx)(p,{className:e.subtitle,children:`记录服务器版本迭代与功能更新`}),(0,Z.jsx)(D,{source:W})]}),(0,Z.jsxs)(h,{className:e.section,id:`help`,children:[(0,Z.jsx)(p,{className:e.badge,children:`玩家指南`}),(0,Z.jsx)(p,{className:e.title,children:`服务器帮助`}),(0,Z.jsx)(p,{className:e.subtitle,children:`指令速查、特殊指令与机器人指令`}),(0,Z.jsx)(te,{english:t}),(0,Z.jsx)(w,{style:{margin:`20px 0`}}),(0,Z.jsx)(D,{source:"等级指南（McMMO）可在服务器内使用 `/mctop` 查看，完整指南见旧版文档。"})]}),(0,Z.jsxs)(h,{className:e.section,id:`moderator`,children:[(0,Z.jsx)(p,{className:e.badge,children:`管理规范`}),(0,Z.jsx)(p,{className:e.title,children:`协管守则`}),(0,Z.jsx)(p,{className:e.subtitle,children:`服务器协管人员工作规范与行为准则`}),(0,Z.jsx)(D,{source:o.moderator})]}),(0,Z.jsxs)(h,{className:e.section,id:`appeal`,children:[(0,Z.jsx)(p,{className:e.badge,children:`申诉指南`}),(0,Z.jsx)(p,{className:e.title,children:`起床战争违规申诉`}),(0,Z.jsx)(p,{className:e.subtitle,children:`零信任架构下的标准化申诉取证流程`}),(0,Z.jsx)(`div`,{className:e.downloads,children:(0,Z.jsx)(u,{appearance:`secondary`,as:`a`,href:`https://github.com/obsproject/obs-studio/releases`,target:`_blank`,rel:`noreferrer`,children:`下载 OBS 录制预设`})}),(0,Z.jsx)(D,{source:o.appeal})]}),(0,Z.jsxs)(h,{className:e.section,id:`terms`,children:[(0,Z.jsx)(p,{className:e.badge,children:`法律文档`}),(0,Z.jsx)(p,{className:e.title,children:`4U4N 无规则生存服务器 — 服务条款`}),(0,Z.jsx)(p,{className:e.subtitle,children:`登录即表示您已阅读、理解并同意本条款的全部内容。`}),(0,Z.jsx)(D,{source:o.terms})]}),(0,Z.jsx)(w,{}),(0,Z.jsxs)(p,{className:e.muted,style:{display:`block`,marginTop:`16px`},children:[`附则：本条款最终解释权归 4U4N 服务器管理团队所有。 · 官方 QQ 群：1104679773 或 758633338 · `,(0,Z.jsx)(T,{href:`mailto:Feedback@4u4n.fun`,children:`Feedback@4u4n.fun`})]})]})]})}export{ne as default};