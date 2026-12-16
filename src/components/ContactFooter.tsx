const DEVELOPER_EMAIL = 'dev-placeholder@example.com'; // TODO: 替换为真实联系邮箱

export default function ContactFooter() {
  return (
    <footer className="contact-footer">
      发现信息有误？需要更新琴房信息？{' '}
      <a href={`mailto:${DEVELOPER_EMAIL}`}>请联系开发者</a>
    </footer>
  );
}
