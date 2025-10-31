export default function InfoBanner() {
  return (
    <div className="mt-20 bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-4">
      <div className="max-w-7xl mx-auto text-center text-sm md:text-base">
        <p className="font-semibold">
          📍 Pickup: Sundays 9am-1pm @ Boca Raton Farmers Market - 4950 Communication Ave, Boca Raton, FL
        </p>
        <p className="mt-1 text-xs md:text-sm opacity-90">
          Orders placed by Wednesday @ 7pm | Provide name and order # during pickup
        </p>
      </div>
    </div>
  )
}
