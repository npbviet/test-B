import Link from "next/link";
import styles from "./page.module.scss";
import Button from "@/components/Button/Button";
import Card from "@/components/Card/Card";

export default function Home() {
  return (
    <main>
      <h1 className={styles["page__title"]}>Home Page</h1>
      <div className={styles.home}>
        <Card className={styles["home__card"]}>
          <h2 className={styles["home__title"]}>Facebook AI Autoposter</h2>

          <p className={styles["home__desc"]}>
            Tạo và đăng bài lên Facebook tự động bằng AI. Chỉ cần nhập chủ đề,
            chúng tôi sẽ tạo nội dung hấp dẫn và đăng lên trang của bạn!
          </p>

          <div className={styles["home__actions"]}>
            <Link href="/login">
              <Button>Đăng nhập</Button>
            </Link>

            <Link href="/create-post">
              <Button variant="secondary">Tạo bài đăng</Button>
            </Link>
          </div>
        </Card>
      </div>
    </main>
  );
}
