// Simple test script to verify core functionality
import { translationService } from '../services/TranslationService';
import { storageService } from '../services/StorageService';

export const runTests = async () => {
  console.log('🧪 Starting Thou2Now tests...');

  try {
    // Test 1: Storage initialization
    console.log('📚 Testing storage initialization...');
    await storageService.initialize();
    console.log('✅ Storage initialized successfully');

    // Test 2: Language detection
    console.log('🔍 Testing language detection...');
    const shakespeareanText = "Wherefore art thou Romeo?";
    const modernText = "Why are you Romeo?";

    const shakespeareanDetection = translationService.detectLanguage(shakespeareanText);
    const modernDetection = translationService.detectLanguage(modernText);

    console.log(`Shakespearean text detection:`, shakespeareanDetection);
    console.log(`Modern text detection:`, modernDetection);

    if (shakespeareanDetection.isShakespearean && !modernDetection.isShakespearean) {
      console.log('✅ Language detection working correctly');
    } else {
      console.log('❌ Language detection has issues');
    }

    // Test 3: Offline translation
    console.log('🔄 Testing offline translation...');
    const offlineResult = await translationService.translate(
      "thou art",
      'shakespearean_to_modern',
      false
    );

    console.log('Offline translation result:', offlineResult);

    if (offlineResult.outputText.toLowerCase().includes('you are')) {
      console.log('✅ Offline translation working correctly');
    } else {
      console.log('⚠️ Offline translation may need improvement');
    }

    // Test 4: Dictionary lookup
    console.log('📖 Testing dictionary lookup...');
    const wordEntry = await storageService.getShakespeareanWord('thou');

    if (wordEntry && wordEntry.modernEquivalent) {
      console.log(`✅ Dictionary lookup working: ${wordEntry.shakespeareanWord} → ${wordEntry.modernEquivalent}`);
    } else {
      console.log('❌ Dictionary lookup failed');
    }

    // Test 5: Translation patterns
    console.log('🔧 Testing translation patterns...');
    const patterns = await storageService.getTranslationPatterns();

    if (patterns && patterns.length > 0) {
      console.log(`✅ Found ${patterns.length} translation patterns`);
    } else {
      console.log('❌ No translation patterns found');
    }

    console.log('🎉 All tests completed!');

    return {
      success: true,
      results: {
        storage: true,
        languageDetection: shakespeareanDetection.isShakespearean && !modernDetection.isShakespearean,
        offlineTranslation: offlineResult.outputText.toLowerCase().includes('you are'),
        dictionary: wordEntry !== null,
        patterns: patterns && patterns.length > 0
      }
    };

  } catch (error) {
    console.error('❌ Test failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};