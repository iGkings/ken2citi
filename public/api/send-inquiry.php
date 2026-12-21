<?php
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Method not allowed."]);
    exit;
}

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid request payload."]);
    exit;
}

// Strip CR/LF to prevent email header injection
$cleanHeaderValue = function ($value) {
    return trim(str_replace(["\r", "\n"], "", (string) $value));
};

$fullName  = $cleanHeaderValue($data["fullName"] ?? "");
$email     = filter_var($cleanHeaderValue($data["email"] ?? ""), FILTER_VALIDATE_EMAIL);
$phone     = $cleanHeaderValue($data["phone"] ?? "");
$orderType = $cleanHeaderValue($data["orderType"] ?? "Wholesale / Bulk Order");
$interest  = $cleanHeaderValue($data["interest"] ?? "");
$message   = trim((string) ($data["message"] ?? ""));

if (!$fullName || !$email || !$phone || !$interest || !$message) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Please fill in all required fields."]);
    exit;
}

// Hostinger domain mailbox (must exist in Hostinger hPanel -> Emails)
$domainSender = "contact@ken2citicool.com";
$to           = "contact@ken2citicool.com";
$cc           = "Kenciticool@gmail.com";
$subject      = "New Website Inquiry: $interest ($fullName)";

$body = "Ken2Citi Cool Technical Services - New Customer Inquiry\n"
      . "======================================================\n"
      . "Full Name / Company: $fullName\n"
      . "Phone / WhatsApp:    $phone\n"
      . "Email Address:       $email\n"
      . "Order Scale:         $orderType\n"
      . "Item of Interest:    $interest\n\n"
      . "Message / Quantities:\n"
      . "$message\n";

$headers = "From: Ken2Citi Cool Website <$domainSender>\r\n"
         . "Reply-To: $fullName <$email>\r\n"
         . "Cc: $cc\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n"
         . "X-Mailer: PHP/" . phpversion();

if (@mail($to, $subject, $body, $headers)) {
    echo json_encode(["success" => true, "message" => "Inquiry sent successfully."]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Unable to deliver email right now. Please forward your inquiry via WhatsApp."
    ]);
}
