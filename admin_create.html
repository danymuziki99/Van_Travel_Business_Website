<?php
// VERY simple admin post creator for demo purposes.
require_once __DIR__ . '/config.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $title = $_POST['title'];
  $slug = preg_replace('/[^a-z0-9-]+/','-',strtolower($_POST['slug'] ?: $title));
  $excerpt = $_POST['excerpt'];
  $content = $_POST['content'];
  // image upload (optional)
  $imageName = null;
  if (!empty($_FILES['image']['name'])) {
    $targetDir = __DIR__ . '/assets/images/';
    if (!is_dir($targetDir)) mkdir($targetDir, 0755, true);
    $imageName = basename($_FILES['image']['name']);
    move_uploaded_file($_FILES['image']['tmp_name'], $targetDir . $imageName);
  }
  $stmt = $pdo->prepare('INSERT INTO posts (title, slug, excerpt, content, image) VALUES (?, ?, ?, ?, ?)');
  $stmt->execute([$title, $slug, $excerpt, $content, $imageName]);
  header('Location: index.php#blog'); exit;
}
?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Create Post</title><link rel="stylesheet" href="assets/styles.css"></head>
<body>
  <?php include 'index_header_stub.php'; ?>
  <main class="container section">
    <h1>Create a Post (admin)</h1>
    <form method="post" enctype="multipart/form-data" class="admin-form">
      <label>Title<input name="title" required></label>
      <label>Slug (optional)<input name="slug"></label>
      <label>Excerpt<textarea name="excerpt"></textarea></label>
      <label>Content (HTML allowed)<textarea name="content" rows="10"></textarea></label>
      <label>Image<input type="file" name="image" accept="image/*"></label>
      <button class="btn" type="submit">Create</button>
    </form>
  </main>
  <?php include 'footer_stub.php'; ?>
</body></html>