// Copy Protection Testing Script
// Paste this into your browser console on YOUR OWN website to test protections

(function() {
  console.log('=== Starting Copy Protection Test ===');
  
  // Test 1: Select all visible text
  console.log('\n1. Testing text selection...');
  try {
    const range = document.createRange();
    range.selectNodeContents(document.body);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    console.log('✓ Text selection successful');
  } catch (err) {
    console.log('✗ Text selection blocked:', err.message);
  }
  
  // Test 2: execCommand copy
  console.log('\n2. Testing execCommand copy...');
  try {
    const success = document.execCommand('copy');
    console.log(success ? '✓ execCommand copy successful' : '✗ execCommand copy failed');
  } catch (err) {
    console.log('✗ execCommand copy error:', err.message);
  }
  
  // Test 3: Modern Clipboard API
  console.log('\n3. Testing Clipboard API...');
  const textContent = document.body.innerText;
  navigator.clipboard.writeText(textContent)
    .then(() => {
      console.log('✓ Clipboard API successful');
      console.log('Text length copied:', textContent.length, 'characters');
    })
    .catch(err => {
      console.log('✗ Clipboard API blocked:', err.message);
    });
  
  // Test 4: Extract text without copying
  console.log('\n4. Testing text extraction...');
  try {
    const allText = document.body.innerText;
    console.log('✓ Text extracted:', allText.length, 'characters');
    console.log('Preview:', allText.substring(0, 100) + '...');
  } catch (err) {
    console.log('✗ Text extraction failed:', err.message);
  }
  
  // Test 5: Check for copy event listeners
  console.log('\n5. Checking copy protection mechanisms...');
  const hasCopyListener = document.body.oncopy !== null;
  const hasSelectListener = document.body.onselectstart !== null;
  const hasContextListener = document.body.oncontextmenu !== null;
  
  console.log('Copy listener detected:', hasCopyListener);
  console.log('Select listener detected:', hasSelectListener);
  console.log('Context menu listener detected:', hasContextListener);
  
  console.log('\n=== Test Complete ===');
})();
