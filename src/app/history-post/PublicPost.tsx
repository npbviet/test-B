import Card from "@/components/Card/Card";
import styles from "./PublicPost.module.scss";
import Link from "next/link";

type PublishedPost = {
  id: string;
  content: string;
  fbPostId: string;
  fbPostUrl: string;
  createdAt: string;
  pageName: string;
};

interface PublicPostProps {
  posts: PublishedPost[];
  loading: boolean;
}

export default function PublicPost({ posts, loading }: PublicPostProps) {
  return (
    <Card className={styles["create-post__history"]}>
      <div className={styles["create-post__history-header"]}>
        <h3 className={styles["create-post__column-title"]}>
          Bài viết đã đăng
        </h3>
        {loading && <span>Đang tải...</span>}
      </div>
      {posts.length === 0 && !loading && (
        <p className={styles["create-post__history-empty"]}>
          Chưa có bài đăng nào được lưu.
        </p>
      )}
      {posts.length > 0 && (
        <div className={styles["create-post__history-list"]}>
          {posts.map((post) => (
            <div key={post.id} className={styles["create-post__history-item"]}>
              <div className={styles["create-post__history-meta"]}>
                <span>{post.pageName}</span>
                <span>{post.createdAt.substring(0, 10)}</span>
              </div>
              <p className={styles["create-post__history-content"]}>
                {post.content}
              </p>
              <Link
                href={post.fbPostUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles["create-post__history-link"]}
              >
                Xem trên Facebook
              </Link>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
