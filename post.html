<?php
require_once __DIR__ . '/config.php';
$slug = $_GET['slug'] ?? '';
if (!$slug) {
  header('Location: index.php'); exit;
}
$stmt = $pdo->prepare('SELECT * FROM posts WHERE slug = ? LIMIT 1');
$stmt->execute([$slug]);
$post = $stmt->fetch();
if (!$post) {
  http_response_code(404);
  echo "Post not found"; exit;
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title><?php echo htmlspecialchars($post['title']); ?> - Van Travel Blog</title>
  <link rel="stylesheet" href="assets/styles.css">
</head>
<body>
  <?php include 'index_header_stub.php'; // or copy header markup from index.php ?>
  <main class="container section">
    <article class="post-full">
      <h1><?php echo htmlspecialchars($post['title']); ?></h1>
      <div class="meta">Published <?php echo date('F j, Y', strtotime($post['published_at'])); ?></div>
      <?php if ($post['image']): ?>
        <img class="post-full-image" src="assets/images/<?php echo htmlspecialchars($post['image']); ?>" alt="">
      <?php endif; ?>
      <div class="post-content">
        <?php echo $post['content']; // content is saved as HTML or sanitized beforehand ?>
      </div>
    </article>
  </main>
  <?php include 'footer_stub.php'; ?>
</body>
</html>