export default function ContactPage() {
  async function submitContact(formData: FormData) {
    'use server';

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    console.log('Contact form submitted:', { name, email, message });

    // Simulate saving to database
    // In a real app, you'd save to a database here

    // Revalidate the page
    // revalidatePath('/contact'); // Uncomment if needed
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh] p-8">
      <div className="max-w-md w-full bg-gradient-to-br from-purple-900 to-black p-8 rounded-lg border-4 border-yellow-400 shadow-lg shadow-yellow-400/50">
        <h1 className="text-3xl font-black mb-8 text-yellow-400 text-center uppercase tracking-wider">⚡ Contact Us ⚡</h1>
        <form action={submitContact} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-black mb-2 text-yellow-300 uppercase">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-2 border-2 border-yellow-400 bg-black text-yellow-100 rounded font-bold focus:outline-none focus:border-yellow-300"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-black mb-2 text-yellow-300 uppercase">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-2 border-2 border-yellow-400 bg-black text-yellow-100 rounded font-bold focus:outline-none focus:border-yellow-300"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-black mb-2 text-yellow-300 uppercase">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full px-4 py-2 border-2 border-yellow-400 bg-black text-yellow-100 rounded font-bold focus:outline-none focus:border-yellow-300"
            />
          </div>
          <button
            type="submit"
            className="w-full px-4 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-black rounded-lg hover:from-yellow-300 hover:to-yellow-400 border-2 border-yellow-600 transform hover:scale-105 transition-all uppercase tracking-wide"
          >
            ✉️ Send Message
          </button>
        </form>
      </div>
    </div>
  );
}