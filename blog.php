<?php
require_once __DIR__ . '/config.php';
// paginated blog listing
$page = max(1, (int)($_GET['page'] ?? 1));
$perPage = 6;
$offset = ($page - 1) * $perPage;
$totalStmt = $pdo->query('SELECT COUNT(*) FROM posts');
$total = (int)$totalStmt->fetchColumn();
$pages = ceil($total / $perPage);
$stmt = $pdo->prepare('SELECT id, title, slug, excerpt, image, published_at FROM posts ORDER BY published_at DESC LIMIT ? OFFSET ?');
$stmt->bindValue(1, $perPage, PDO::PARAM_INT);
$stmt->bindValue(2, $offset, PDO::PARAM_INT);
$stmt->execute();
$posts = $stmt->fetchAll();
?>
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Blog - Van Travel</title><link rel="stylesheet" href="assets/styles.css"></head>
<body>
  <?php include 'index_header_stub.php'; ?>
  <main class="container section">
    <h1>Blog</h1>
    <div class="blog-grid">
      <?php foreach ($posts as $post): ?>
        <article class="post-card">
          <a href="post.php?slug=<?php echo urlencode($post['slug']); ?>">
            <div class="post-image"><img src="assets/images/<?php echo htmlspecialchars($post['image'] ?: 'placeholder.jpg'); ?>" alt=""></div>
            <div class="post-body"><h3><?php echo htmlspecialchars($post['title']); ?></h3><p><?php echo htmlspecialchars($post['excerpt']); ?></p></div>
          </a>
        </article>
      <?php endforeach; ?>
    </div>

    <div class="pagination">
      <?php for ($p=1;$p<=$pages;$p++): ?>
        <a class="page" href="?page=<?php echo $p; ?>"><?php echo $p; ?></a>
      <?php endfor; ?>
    </div>
  </main>
  <?php include 'footer_stub.php'; ?>
</body></html>
