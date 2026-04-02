<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$host = 'localhost';
$db   = 'u880875773_morningtimes';
$user = 'u880875773_morningtimes';
$pass = 'Morningtimes@2026';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    echo json_encode(["error" => "Connection failed. Please check credentials."]);
    exit;
}

// 1. Create tables if they do not exist
$pdo->exec("CREATE TABLE IF NOT EXISTS marquees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    content TEXT
)");

$pdo->exec("CREATE TABLE IF NOT EXISTS home_news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id VARCHAR(50),
    category VARCHAR(100),
    title VARCHAR(255),
    date_text VARCHAR(100),
    description TEXT,
    image LONGTEXT,
    points TEXT
)");

$method = $_SERVER['REQUEST_METHOD'];

// 2. Fetch all data on GET Request
if ($method === 'GET') {
    $marquees = $pdo->query("SELECT content FROM marquees")->fetchAll(PDO::FETCH_COLUMN);
    $homeNewsRaw = $pdo->query("SELECT * FROM home_news")->fetchAll();
    
    $homeNews = [];
    foreach($homeNewsRaw as $row) {
        $homeNews[] = [
            'id' => $row['client_id'],
            'category' => $row['category'],
            'title' => $row['title'],
            'date' => $row['date_text'],
            'description' => $row['description'],
            'image' => $row['image'],
            'points' => json_decode($row['points'], true)
        ];
    }
    
    echo json_encode([
        'marquees' => $marquees,
        'homeNews' => $homeNews
    ]);
} 

// 3. Save all data on POST Request
elseif ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (isset($input['marquees'])) {
        $pdo->exec("TRUNCATE TABLE marquees");
        $stmt = $pdo->prepare("INSERT INTO marquees (content) VALUES (?)");
        foreach($input['marquees'] as $m) {
            $stmt->execute([$m]);
        }
    }
    
    if (isset($input['homeNews'])) {
        $pdo->exec("TRUNCATE TABLE home_news");
        $stmt = $pdo->prepare("INSERT INTO home_news (client_id, category, title, date_text, description, image, points) VALUES (?, ?, ?, ?, ?, ?, ?)");
        foreach($input['homeNews'] as $n) {
            $stmt->execute([
                $n['id'], 
                $n['category'], 
                $n['title'], 
                $n['date'], 
                $n['description'], 
                $n['image'], 
                json_encode($n['points'] ?? [])
            ]);
        }
    }
    
    echo json_encode(["success" => true]);
}
?>
