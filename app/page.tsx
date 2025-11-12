'use client';
import React from "react";

// 将这三个常量替换为你的实际链接/微信号
const PURCHASE_URL = "https://your-kami-link.example"; // 发卡/购买链接
const RECHARGE_URL = "https://your-recharge-portal.example"; // 充值入口
const WECHAT_ID = "your_wechat_id"; // 客服微信号

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-slate-900 text-white grid place-content-center font-bold">AC</div>
            <div className="font-semibold">aichong.online · 爱充</div>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <a href="#pricing" className="text-sm hover:opacity-80">价格</a>
            <a href="#steps" className="text-sm hover:opacity-80">流程</a>
            <a href="#features" className="text-sm hover:opacity-80">优势</a>
            <a href="#contact" className="text-sm hover:opacity-80">客服</a>
            <a data-track="checkout" href={PURCHASE_URL} className="ml-2 inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition">购买卡密</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_0%,#000_10%,transparent_60%)]">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[36rem] w-[36rem] rounded-full bg-indigo-200 blur-3xl" />
          <div className="absolute -top-16 left-1/3 h-[26rem] w-[26rem] rounded-full bg-emerald-200 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                一键开通 <span className="text-slate-600">ChatGPT Plus</span>
              </h1>
              <p className="mt-4 text-slate-600">
                安全、省心、快速到账。我们提供正规合规的代充值/代购服务，支持自动化流程与人工协助，详细教程永久免费。
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a data-track="checkout" href={PURCHASE_URL} className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition shadow">
                  ⚡ 购买卡密
                </a>
                <a data-track="checkout" href={RECHARGE_URL} className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-white border border-slate-200 hover:border-slate-300 transition shadow-sm">
                  充值入口
                </a>
                <a href="#video" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-white border border-slate-200 hover:border-slate-300 transition shadow-sm">
                  ▶︎ 视频教程
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                <li>24/7 在线客服</li>
                <li>自动化流程</li>
                <li>教程全公开</li>
              </ul>
            </div>
            {/* 右侧卡片 */}
            <div className="lg:justify-self-end w-full max-w-md lg:max-w-lg">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-sm text-slate-500">当前套餐</div>
                <div className="mt-2 text-3xl font-bold">Plus 会员开通</div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-200 p-4">
                    <div className="text-xs text-slate-500">官方价</div>
                    <div className="mt-1 text-2xl font-semibold">¥158</div>
                    <div className="mt-2 text-xs text-slate-500">按月订阅</div>
                  </div>
                  <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4">
                    <div className="text-xs text-emerald-700">首月优惠</div>
                    <div className="mt-1 text-2xl font-semibold text-emerald-700">¥140</div>
                    <div className="mt-2 text-xs text-emerald-700">示例价格，可自定义</div>
                  </div>
                </div>
                <a data-track="checkout" href={PURCHASE_URL} className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition">立即购买</a>
                <p className="mt-3 text-center text-xs text-slate-500">价格仅为模板示例，请按实际调整</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 客户评价 */}
      <section id="testimonials" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">客户真实评价</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Leo", text: "到账快，教程清晰，体验很好。" },
            { name: "Mia", text: "客服响应快，问题都解决了。" },
            { name: "Chen", text: "省心不少，值得推荐！" },
          ].map((t, i) => (
            <figure key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-amber-500" aria-hidden>
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <blockquote className="mt-3 text-slate-700">{t.text}</blockquote>
              <figcaption className="mt-3 text-sm text-slate-500">— {t.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 三步完成充值 */}
      <section id="steps" className="bg-white/60 border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold">三步完成</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { title: "点击购买", desc: "选择套餐并完成付款。", cta: "购买卡密", href: PURCHASE_URL },
              { title: "获取登录", desc: "使用你的官方账号登录（或按教程步骤）。", cta: "查看教程", href: "#video" },
              { title: "瞬间到账", desc: "系统自动处理，权限秒开。", cta: "前往充值", href: RECHARGE_URL },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="h-9 w-9 rounded-xl bg-slate-900 text-white grid place-content-center font-bold">{i + 1}</div>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-slate-600">{s.desc}</p>
                <a data-track="checkout" href={s.href} className="mt-4 inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition">{s.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 为什么选择我们 */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold">为什么选择我们？</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "全自动流程", desc: "下单后自动处理，无需复杂操作。" },
            { title: "合理费率", desc: "可自定义优惠与阶梯价格。" },
            { title: "账号安全优先", desc: "仅在用户授权范围内操作，严格保护隐私。" },
            { title: "教程与文档", desc: "完整公开教程，遇到问题可人工协助。" },
            { title: "合规与透明", desc: "遵循平台政策与当地法规，清晰展示条款。" },
            { title: "多渠道支付", desc: "支持多种支付方式（按你的实际接入）。" },
          ].map((f, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 信任保障 */}
      <section className="bg-white/60 border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold">信任保障</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {[
              { title: "正规渠道", desc: "使用合规通道完成充值，拒绝灰色手段。" },
              { title: "自动与人工结合", desc: "7x24 自动处理 + 人工复核，异常可人工介入。" },
              { title: "售后与发票", desc: "可提供售后支持与正规发票（按你的实际政策）。" },
            ].map((g, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold">{g.title}</h3>
                <p className="mt-2 text-slate-600">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 使用说明 */}
      <section id="guide" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold">使用说明</h2>
        <ol className="mt-6 list-decimal pl-5 space-y-3 text-slate-700">
          <li>在你的发卡平台自助购买卡密（把顶部“购买卡密”链接指向你的平台）。</li>
          <li>打开你的充值网站，按页面提示完成充值操作（把“充值入口”链接指向你的站点）。</li>
          <li>可结合视频教程一步步操作（把“视频教程”锚点替换为实际视频）。</li>
        </ol>
      </section>

      {/* 联系客服 */}
      <section id="contact" className="bg-white/60 border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold">遇到问题？</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm text-slate-500">专属客服微信</div>
              <div className="mt-1 text-2xl font-semibold">{WECHAT_ID}</div>
              <button
                onClick={() => navigator.clipboard?.writeText(WECHAT_ID)}
                className="mt-4 inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition"
              >
                复制微信号
              </button>
              <p className="mt-2 text-xs text-slate-500">已添加过的用户无需重复添加</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">常见问题</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• 开通时长：通常几秒至数分钟内完成。</li>
                <li>• 退款/售后：请在购买前阅读你的售后政策。</li>
                <li>• 账号安全：仅在获得用户授权后进行必要操作。</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 视频教程占位 */}
      <section id="video" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold">视频教程</h2>
        <div className="mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 grid place-content-center text-slate-500">
          在这里嵌入你的视频（如：B站/抖音/YouTube iframe）
        </div>
      </section>

      {/* 页脚 */}
      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-500">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p>© {new Date().getFullYear()} aichong.online 爱充 Plus 充值服务。本站与 OpenAI 无关，仅提供信息与技术服务。</p>
            <div className="flex gap-3">
              <a href="#" className="hover:underline">服务条款</a>
              <a href="#" className="hover:underline">隐私政策</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}