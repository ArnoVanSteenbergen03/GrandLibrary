export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
          <div className="md:flex">
            <div className="md:w-1/3">
              <div className="w-full h-[400px] bg-gray-200" />
            </div>

            <div className="md:w-2/3 p-6">
              <div className="h-8 bg-gray-200 rounded w-3/4 mb-4" />

              <div className="mb-4">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>

              <div className="mb-4">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
                <div className="flex gap-2">
                  <div className="h-6 bg-gray-200 rounded w-20" />
                  <div className="h-6 bg-gray-200 rounded w-20" />
                  <div className="h-6 bg-gray-200 rounded w-20" />
                </div>
              </div>

              <div className="mb-4">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                </div>
              </div>

              <div className="mb-4">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-2/3" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                </div>
              </div>

              <div className="mb-4">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
                <div className="flex items-center gap-2">
                  <div className="h-6 bg-gray-200 rounded w-24" />
                  <div className="h-4 bg-gray-200 rounded w-32" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 p-6">
            <div className="h-6 bg-gray-200 rounded w-1/4 mb-4" />
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border-b border-gray-200 pb-4">
                  <div className="flex items-center mb-2">
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div
                          key={star}
                          className="w-5 h-5 bg-gray-200 rounded"
                        />
                      ))}
                    </div>
                    <div className="ml-2 h-4 bg-gray-200 rounded w-24" />
                  </div>
                  <div className="h-4 bg-gray-200 rounded w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
