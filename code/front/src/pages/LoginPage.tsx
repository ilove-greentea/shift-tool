import "./LoginPage.css";

import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <div>
      <h1>Shift Tool</h1>
      <h3>ログインしてください</h3>
      <form>
        <input type="email" placeholder="メールアドレス" />
        <input type="password" placeholder="パスワード" />
        <button type="submit">ログイン</button>
        <a href="#forgot-password">パスワードを忘れた場合はこちら</a>
        <Link to="/register">新規登録はこちら</Link>
      </form>
    </div>
  );
}

export default LoginPage;
