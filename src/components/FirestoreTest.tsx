import { useState } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';

export function FirestoreTest() {
  const [status, setStatus] = useState<string>('');
  const [testing, setTesting] = useState(false);

  const testFirestore = async () => {
    setTesting(true);
    setStatus('Testing Firestore connection...');

    try {
      setStatus('Step 1: Adding test document...');
      const testData = {
        test: true,
        timestamp: Date.now(),
        message: 'Test document'
      };

      const docRef = await addDoc(collection(db, 'test_collection'), testData);
      setStatus(`Step 2: Test document added with ID: ${docRef.id}`);

      await new Promise(resolve => setTimeout(resolve, 1000));

      setStatus('Step 3: Reading test documents...');
      const querySnapshot = await getDocs(collection(db, 'test_collection'));
      setStatus(`Step 4: Found ${querySnapshot.size} test document(s)`);

      await new Promise(resolve => setTimeout(resolve, 1000));

      setStatus('Step 5: Cleaning up test document...');
      await deleteDoc(doc(db, 'test_collection', docRef.id));

      setStatus('✅ SUCCESS! Firestore is working correctly.');
    } catch (error: any) {
      setStatus(`❌ ERROR: ${error.message}\n\nDetails: ${JSON.stringify(error, null, 2)}`);
      console.error('Firestore test error:', error);
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-[#3d4f5c] mb-4">Firestore Connection Test</h3>
      <button
        onClick={testFirestore}
        disabled={testing}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed mb-4"
      >
        {testing ? 'Testing...' : 'Test Firestore Connection'}
      </button>

      {status && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <pre className="text-sm whitespace-pre-wrap font-mono">{status}</pre>
        </div>
      )}
    </div>
  );
}
