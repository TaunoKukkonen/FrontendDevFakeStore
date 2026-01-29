
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          About Us
        </h1>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Our Story
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula.
            Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.
            Ut in nulla enim. Phasellus molestie magna non est bibendum
            non venenatis nisl tempor.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Suspendisse potenti. Sed egestas, ante et vulputate volutpat,
            eros pede semper est, vitae luctus metus libero eu augue.
            Morbi purus libero, faucibus adipiscing, commodo quis, gravida
            id, est. Sed lectus. Praesent elementum hendrerit tortor.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Vestibulum auctor dapibus neque. Maecenas at nisl euismod
            nulla molestie condimentum. Mauris vitae nibh non neque
            elementum ultricies. Fusce tellus odio, dapibus id fermentum
            quis, suscipit id justo.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Sed egestas, ante et vulputate volutpat, eros pede semper est,
            vitae luctus metus libero eu augue. Morbi purus libero,
            faucibus adipiscing, commodo quis, gravida id, est.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Our Values
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 leading-relaxed">
            <li>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Nullam in dui mauris.
            </li>
            <li>
              Vivamus hendrerit arcu sed erat molestie vehicula.
              Sed auctor neque eu tellus rhoncus.
            </li>
            <li>
              Ut in nulla enim. Phasellus molestie magna non est bibendum
              non venenatis nisl tempor.
            </li>
            <li>
              Suspendisse potenti. Sed egestas, ante et vulputate volutpat,
              eros pede semper est.
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}