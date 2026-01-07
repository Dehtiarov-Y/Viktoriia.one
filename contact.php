<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Получение и очистка данных
    $name = strip_tags(trim($_POST["name"]));
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $message = trim($_POST["message"]);

    // Куда отправлять
    $to = "viktoriia@vdesign.one";
    
    // Тема письма
    $subject = "Новое сообщение с портфолио от $name";

    // Содержимое
    $email_content = "Имя: $name\n";
    $email_content .= "Email: $email\n\n";
    $email_content .= "Сообщение:\n$message\n";

    // Заголовки
    $headers = "From: $name <$email>";

    // Отправка
    if (mail($to, $subject, $email_content, $headers)) {
        // Редирект обратно на сайт с сообщением об успехе
        echo "<script>alert('Спасибо! Ваше сообщение отправлено.'); window.location.href = 'index.html';</script>";
    } else {
        echo "<script>alert('Ошибка при отправке. Попробуйте позже.'); window.location.href = 'index.html';</script>";
    }
} else {
    // Если файл открыли напрямую без отправки формы
    header("Location: index.html");
}
?>