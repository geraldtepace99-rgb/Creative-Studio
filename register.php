<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

function respond(int $status, string $message): never
{
    http_response_code($status);
    echo json_encode(['message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, 'Method not allowed.');
}

$name = trim((string) ($_POST['name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$password = (string) ($_POST['password'] ?? '');
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || strlen($name) > 100) {
    respond(422, 'Enter a name of 1–100 characters.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    respond(422, 'Enter a valid email address.');
}

if (strlen($password) < 8 || strlen($password) > 72) {
    respond(422, 'Your password must be 8–72 characters.');
}

if (strlen($message) > 5000) {
    respond(422, 'Your message must be 5,000 characters or fewer.');
}

try {
    $pdo = require __DIR__ . '/../private/database.php';
    $pdo->beginTransaction();

    $statement = $pdo->prepare(
        'INSERT INTO users (name, email, password_hash) VALUES (:name, :email, :password_hash)'
    );
    $statement->execute([
        'name' => $name,
        'email' => $email,
        'password_hash' => password_hash($password, PASSWORD_DEFAULT),
    ]);

    $userId = (int) $pdo->lastInsertId();
    if ($message !== '') {
        $statement = $pdo->prepare(
            'INSERT INTO contact_messages (user_id, message) VALUES (:user_id, :message)'
        );
        $statement->execute(['user_id' => $userId, 'message' => $message]);
    }

    $pdo->commit();
    respond(201, 'Account created successfully.');
} catch (PDOException $exception) {
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }

    if ($exception->getCode() === '23000') {
        respond(409, 'An account with that email already exists.');
    }

    error_log($exception->getMessage());
    respond(500, 'The account could not be saved. Check that the database is running and configured.');
}