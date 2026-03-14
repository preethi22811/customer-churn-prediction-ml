const About = () => {
    return (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-brand-600 to-indigo-700 py-16 px-8 text-white text-center">
                <h1 className="text-4xl font-bold mb-4">About ChurnSense</h1>
                <p className="text-brand-100 text-lg max-w-2xl mx-auto">
                    A full-stack machine learning integrated system designed to predict and analyze customer churn.
                </p>
            </div>

            <div className="p-8 md:p-12 prose prose-brand max-w-none text-gray-600">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Architecture</h2>
                <p className="mb-6">
                    This system is built using modern web technologies and a powerful Machine Learning backbone. The architecture is split into three main components:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <h3 className="font-bold text-brand-600 mb-2">Frontend</h3>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            <li>React (Vite)</li>
                            <li>Tailwind CSS</li>
                            <li>Framer Motion</li>
                            <li>Chart.js</li>
                        </ul>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <h3 className="font-bold text-emerald-600 mb-2">Backend</h3>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            <li>Node.js</li>
                            <li>Express.js API</li>
                            <li>MongoDB Database</li>
                            <li>Mongoose ORM</li>
                        </ul>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <h3 className="font-bold text-indigo-600 mb-2">Machine Learning</h3>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            <li>Python 3</li>
                            <li>Scikit-Learn</li>
                            <li>Pandas & Numpy</li>
                            <li>Random Forest Classifier</li>
                        </ul>
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-4">How it Works</h2>
                <p className="mb-4">
                    When you enter customer data on the prediction page, the React frontend securely sends this JSON data to our Node.js Backend API.
                </p>
                <p className="mb-4">
                    The backend then spawns a Python child process, feeding it the data. The python script loads the pre-trained `churn_model.pkl` (a Random Forest classifier), applies exactly the same `StandardScaler` and `LabelEncoder` transformations that were used during training, and outputs the result.
                </p>
                <p>
                    The Node.js server parses this prediction, saves the complete record in your MongoDB database for dashboard analytics, and instantly returns the result to the UI where it's displayed with dynamic animations.
                </p>
            </div>
        </div>
    );
};

export default About;
