import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "톡톡팝 개인정보처리방침",
  description: "STUDIO 1216 TokTokPop privacy policy",
};

const supportEmail = "studio1216@lna-corp.com";

export default function TokTokPopPrivacyPage() {
  return (
    <main style={{ width: "min(100% - 48px, 760px)", margin: "56px auto", lineHeight: 1.75 }}>
      <header style={{ marginBottom: 24 }}>
        <p lang="en" style={{ fontWeight: 600, letterSpacing: "0.12em" }}>STUDIO 1216</p>
        <h1>톡톡팝 개인정보처리방침</h1>
        <p>시행일 2026년 11월 30일</p>
        <p><a href="#english" style={{ textDecoration: "underline" }}>English</a> · <a href="#japanese" style={{ textDecoration: "underline" }}>日本語</a></p>
      </header>
      <section style={{ display: "grid", gap: 12 }}>
        <h2>운영자와 연락처</h2>
        <p>톡톡팝 운영자 및 개인정보 보호 담당자는 임영빈(STUDIO 1216)입니다. 개인정보 문의와 권리 행사는 <a href={`mailto:${supportEmail}`} style={{ textDecoration: "underline" }}>{supportEmail}</a>로 접수합니다.</p>
        <h2>처리하는 정보와 목적</h2>
        <ul style={{ paddingInlineStart: 24 }}>
          <li>캠페인은 계정 없이 플레이할 수 있습니다. 게임은 스테이지, 시도 식별값, 성공 여부 등을 처리하여 단계별 성공률을 계산합니다.</li>
          <li>공개 랭킹에 참여하면 앱 설치 식별 정보, 사용자가 선택한 닉네임, 참가 모드, 클리어 진도, 시도 횟수, 소요 시간 및 주간 기록을 처리합니다. 이 정보는 순위를 계산하고 기록과 닉네임을 관리하는 데 사용됩니다.</li>
          <li>공개 순위표에는 닉네임과 경기 기록이 표시되며, 신고와 차단을 위해 별도의 순위 참조값이 제공됩니다. 기기의 차단 목록은 해당 기기에 저장됩니다.</li>
          <li>고객지원이나 신고 메일을 보내면 보낸 사람의 이메일과 문의에 포함한 정보를 처리합니다. 비밀번호나 결제정보는 보내지 마세요.</li>
          <li>웹 및 API 서비스를 제공하고 장애나 악용을 조사하기 위해 호스팅 사업자가 IP 주소, 접속 시각 등 요청 로그를 처리할 수 있습니다.</li>
        </ul>
        <p>이 버전은 대상 광고나 앱 간 광고 추적에 위 정보를 사용하지 않습니다.</p>
        <h2>서비스 제공업체 및 국외 처리</h2>
        <p>웹사이트와 게임 API 요청은 Vercel Inc.가 처리합니다. 게임 API는 요청 시 네트워크를 통해 미국 리전에서 실행되며, 서비스를 제공하기 위해 요청에 포함된 게임 데이터와 접속 정보를 처리합니다. 문의는 <a href="mailto:privacy@vercel.com">privacy@vercel.com</a>으로 할 수 있습니다.</p>
        <p>Supabase, Inc.는 게임 기록을 보관하고 조회하는 데이터베이스를 제공합니다. 톡톡팝의 운영 데이터베이스 리전은 대한민국 서울입니다. 관련 문의는 <a href="mailto:privacy@supabase.com">privacy@supabase.com</a>으로 할 수 있습니다.</p>
        <p>국외 처리를 원하지 않으면 네트워크 기능을 이용하지 않거나 아래 연락처로 권리를 행사할 수 있습니다. 그러면 순위표 및 다른 온라인 기능의 이용이 제한될 수 있습니다.</p>
        <h2>보유 기간과 파기</h2>
        <p>닉네임과 연결된 기록은 이용자가 해당 기록을 유지하는 동안 순위와 기록 관리 목적으로 보유합니다. 단계별 시도 기록은 성공률 산출과 중복 집계 방지에 필요한 동안, 지원 이메일은 문의나 신고에 대응하는 데 필요한 동안 보유합니다. 보안·운영 로그는 장애나 악용 대응에 필요한 기간 동안 처리합니다. 처리 목적이 달성되거나 적법한 삭제 요청이 확인되면 해당 정보를 삭제합니다. 법령에 따른 보존 의무가 있으면 그 의무가 적용되는 기록을 해당 기간 동안 보관한 뒤 파기합니다.</p>
        <h2>열람, 정정, 공개 중단 및 삭제</h2>
        <p>열람·정정·삭제, 처리 정지, 동의 철회나 공개 순위 기록의 삭제를 원하면 위 이메일로 요청할 수 있습니다. 사용한 닉네임, 게임 모드 및 대략적인 이용 시점을 알려 주세요. 공개 닉네임만으로는 요청자의 기록을 확인하기 어려울 수 있어, 다른 사람의 기록을 보호하기 위해 확인에 필요한 정보를 추가로 요청할 수 있습니다.</p>
      </section>
      <section id="english" lang="en" style={{ display: "grid", gap: 12, marginTop: 40 }}>
        <h2>TokTokPop Privacy Policy</h2>
        <p>Effective November 30, 2026. TokTokPop is operated by Youngbin Lim (STUDIO 1216). Contact {supportEmail} for privacy questions, access, correction, removal from public rankings, deletion, or withdrawal of consent.</p>
        <p>Campaign play does not require an account. Stage, attempt reference and success data help produce clear-rate statistics. If you enter public rankings, we process your chosen nickname, app installation identification information, mode, progress, attempts, elapsed time and weekly results to operate the rankings. The leaderboard displays your nickname, results and a separate reference for reporting and blocking. Your blocked-player list is stored on your device. If you email us, we handle your address and the information you choose to send.</p>
        <p>Vercel Inc. hosts the site and processes game API requests in the United States, including game data sent with requests and technical connection logs. Contact privacy@vercel.com. Supabase, Inc. hosts the game database in Seoul, South Korea. Contact privacy@supabase.com. Avoiding online features may limit access to leaderboards and other network features. This version does not use this information for targeted advertising or cross-app ad tracking.</p>
        <p>We keep records linked to a nickname while the user maintains those records, stage data as needed for statistics and deduplication, correspondence for as long as needed to handle it, and logs as needed to operate and protect the service. We delete information when those purposes end or a valid deletion request is verified, subject to required legal retention. In a request, include your nickname, mode and approximate activity date. We may ask for further information to verify which records are yours.</p>
      </section>
      <section id="japanese" lang="ja" style={{ display: "grid", gap: 12, marginTop: 40 }}>
        <h2>トクトクポップ プライバシーポリシー</h2>
        <p>2026年11月30日施行。運営者は Youngbin Lim（STUDIO 1216）です。プライバシーに関するお問い合わせ、開示・訂正・削除、ランキングの公開停止、同意の撤回は {supportEmail} までご連絡ください。</p>
        <p>キャンペーンはアカウント登録なしで遊べます。クリア率の計算にステージ、試行の識別情報、クリアの有無を使用します。公開ランキングに参加すると、ニックネーム、アプリのインストール識別情報、モード、進行状況、試行回数、所要時間、週間記録を処理します。ランキングにはニックネーム、成績、報告・ブロック用の参照番号が表示されます。ブロック一覧は端末に保存されます。メールでお問い合わせいただいた場合は、送信元のメールアドレスと記載内容を処理します。</p>
        <p>Vercel Inc. はウェブサイトを提供し、ゲームデータや接続情報を含むゲームAPIのリクエストを米国で処理します（privacy@vercel.com）。データベースは Supabase, Inc. が韓国・ソウルで提供します（privacy@supabase.com）。オンライン機能を利用しない場合、ランキングなどは利用できないことがあります。このバージョンではターゲティング広告やアプリ間の広告追跡にこれらの情報を使用しません。</p>
        <p>ニックネームと関連付けられた記録は利用者が維持している間、ステージ記録は集計と重複防止に必要な間、お問い合わせは対応に必要な間、ログは運用と安全確保に必要な間保管します。利用目的が終了した場合や有効な削除依頼を確認した場合は、法令上の保存義務がある場合を除き削除します。ご依頼にはニックネーム、モード、おおよその利用時期をお知らせください。記録がご本人のものであることを確認するために追加情報をお願いする場合があります。</p>
      </section>
      <footer style={{ marginTop: 36 }}>
        <Link href="/toktokpop/support" style={{ textDecoration: "underline" }}>톡톡팝 고객지원 · Support</Link>
      </footer>
    </main>
  );
}
