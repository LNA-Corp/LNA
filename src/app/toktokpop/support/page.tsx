import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "톡톡팝 고객지원",
  description: "STUDIO 1216 톡톡팝 고객지원 · TokTokPop Support",
};

const email = "studio1216@lna-corp.com";

export default function TokTokPopSupportPage() {
  return (
    <main style={{ width: "min(100% - 48px, 680px)", margin: "64px auto", lineHeight: 1.75 }}>
      <header style={{ marginBottom: 32 }}>
        <p lang="en" style={{ fontWeight: 600, letterSpacing: "0.12em" }}>STUDIO 1216</p>
        <h1 style={{ fontSize: "clamp(26px, 6vw, 40px)", lineHeight: 1.25 }}>
          톡톡팝 고객지원
        </h1>
      </header>
      <section aria-label="한국어 고객지원">
        <p>게임 진행, 도전권, 랭킹 기록에 문제가 있거나 공개 닉네임을 신고하려면 이메일로 문의해 주세요.</p>
        <p style={{ marginTop: 8 }}>문제가 생긴 팝과 스테이지 또는 순위표 이름, 앱 버전과 iOS 버전, 문제가 발생한 날짜를 알려 주세요. 닉네임 신고에는 순위표 이름과 해당 닉네임을 적어 주세요.</p>
      </section>
      <section lang="en" style={{ marginTop: 26 }}>
        <h2>TokTokPop Support</h2>
        <p>Contact us for help with gameplay, challenge tickets, or leaderboard records, or to report a public nickname. Include the mode, stage or leaderboard, your app and iOS versions, and when it happened.</p>
      </section>
      <section lang="ja" style={{ marginTop: 26 }}>
        <h2>トクトクポップ サポート</h2>
        <p>ゲームの進行、チャレンジチケット、ランキングに関するお問い合わせや、ニックネームの報告はメールでお送りください。モード、ステージまたはランキング名、アプリとiOSのバージョン、発生日時をお知らせください。</p>
      </section>
      <p style={{ marginTop: 28 }}>
        <a href={`mailto:${email}`} style={{ color: "#245741", textDecoration: "underline" }}>{email}</a>
      </p>
    </main>
  );
}
