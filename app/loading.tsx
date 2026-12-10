export default function Loading() {
  return (
    <div className="qr-loading" role="status" aria-label="جارٍ تحميل الصفحة">
      <img
        src="/logo.svg"
        alt="قلب الرياض للستائر والكنب"
        className="qr-loading-logo"
        width="720"
        height="240"
      />
      <span className="sr-only">جارٍ تحميل الصفحة</span>
    </div>
  )
}
