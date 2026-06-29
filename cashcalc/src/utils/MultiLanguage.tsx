import React from 'react';
import { Alert } from 'react-native';

export type SupportedLanguage = 'en' | 'hi' | 'gu' | 'mr' | 'ta' | 'te' | 'bn' | 'kn' | 'ml' | 'pa';

export interface Translation {
  [key: string]: string;
}

export interface Language {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
  rtl: boolean;
}

export class MultiLanguageService {
  static readonly SUPPORTED_LANGUAGES: Language[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', rtl: false },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', rtl: false },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳', rtl: false },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳', rtl: false },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', rtl: false },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', rtl: false },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳', rtl: false },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳', rtl: false },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳', rtl: false },
    { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳', rtl: false },
  ];

  private static readonly TRANSLATIONS: Record<SupportedLanguage, Translation> = {
    en: {
      // Common
      'ok': 'OK',
      'cancel': 'Cancel',
      'save': 'Save',
      'delete': 'Delete',
      'edit': 'Edit',
      'add': 'Add',
      'search': 'Search',
      'loading': 'Loading...',
      'error': 'Error',
      'success': 'Success',
      'warning': 'Warning',
      'info': 'Information',
      
      // Navigation
      'dashboard': 'Dashboard',
      'billing': 'Billing',
      'ledger': 'Ledger',
      'inventory': 'Inventory',
      'profile': 'Profile',
      'settings': 'Settings',
      'reports': 'Reports',
      'notifications': 'Notifications',
      
      // Dashboard
      'total_sales': 'Total Sales',
      'total_expenses': 'Total Expenses',
      'net_profit': 'Net Profit',
      'total_transactions': 'Total Transactions',
      'average_sale': 'Average Sale',
      'today': 'Today',
      'this_week': 'This Week',
      'this_month': 'This Month',
      'this_year': 'This Year',
      
      // Billing
      'cart': 'Cart',
      'total': 'Total',
      'subtotal': 'Subtotal',
      'tax': 'Tax',
      'discount': 'Discount',
      'payment_method': 'Payment Method',
      'cash': 'Cash',
      'upi': 'UPI',
      'card': 'Card',
      'checkout': 'Checkout',
      'product': 'Product',
      'quantity': 'Quantity',
      'price': 'Price',
      
      // Ledger
      'customers': 'Customers',
      'customer_name': 'Customer Name',
      'phone': 'Phone',
      'email': 'Email',
      'balance': 'Balance',
      'total_due': 'Total Due',
      'last_transaction': 'Last Transaction',
      'status': 'Status',
      'active': 'Active',
      'inactive': 'Inactive',
      
      // Inventory
      'products': 'Products',
      'product_name': 'Product Name',
      'sku': 'SKU',
      'category': 'Category',
      'stock': 'Stock',
      'min_stock': 'Min Stock',
      'supplier': 'Supplier',
      'cost': 'Cost',
      'selling_price': 'Selling Price',
      'low_stock': 'Low Stock',
      'out_of_stock': 'Out of Stock',
      
      // Reports
      'sales_report': 'Sales Report',
      'customer_report': 'Customer Report',
      'inventory_report': 'Inventory Report',
      'top_products': 'Top Products',
      'top_customers': 'Top Customers',
      'revenue': 'Revenue',
      'profit': 'Profit',
      'export': 'Export',
      
      // Settings
      'business_info': 'Business Information',
      'business_name': 'Business Name',
      'business_address': 'Business Address',
      'business_phone': 'Business Phone',
      'business_email': 'Business Email',
      'currency': 'Currency',
      'tax_rate': 'Tax Rate',
      'language': 'Language',
      'theme': 'Theme',
      'backup': 'Backup',
      'restore': 'Restore',
      
      // Profile
      'user_profile': 'User Profile',
      'employee_dashboard': 'Employee Dashboard',
      'customer_management': 'Customer Management',
      'sign_out': 'Sign Out',
      
      // Common Actions
      'confirm': 'Confirm',
      'are_you_sure': 'Are you sure?',
      'yes': 'Yes',
      'no': 'No',
      'retry': 'Retry',
      'close': 'Close',
      'done': 'Done',
      'next': 'Next',
      'previous': 'Previous',
      'finish': 'Finish',
      
      // Messages
      'no_data_found': 'No data found',
      'loading_failed': 'Loading failed',
      'operation_successful': 'Operation successful',
      'operation_failed': 'Operation failed',
      'network_error': 'Network error',
      'invalid_input': 'Invalid input',
      'permission_denied': 'Permission denied',
      
      // Currency
      'currency_symbol': '₹',
      'rupee': 'Rupee',
      'amount': 'Amount',
      
      // Time
      'yesterday': 'Yesterday',
      'last_week': 'Last Week',
      'last_month': 'Last Month',
      'last_year': 'Last Year',
    },
    
    hi: {
      // Common
      'ok': 'ठीक है',
      'cancel': 'रद्द करें',
      'save': 'सेव करें',
      'delete': 'हटाएं',
      'edit': 'संपादित करें',
      'add': 'जोड़ें',
      'search': 'खोजें',
      'loading': 'लोड हो रहा है...',
      'error': 'त्रुटि',
      'success': 'सफलता',
      'warning': 'चेतावनी',
      'info': 'जानकारी',
      
      // Navigation
      'dashboard': 'डैशबोर्ड',
      'billing': 'बिलिंग',
      'ledger': 'लेजर',
      'inventory': 'इन्वेंट्री',
      'profile': 'प्रोफाइल',
      'settings': 'सेटिंग्स',
      'reports': 'रिपोर्ट्स',
      'notifications': 'सूचनाएं',
      
      // Dashboard
      'total_sales': 'कुल बिक्री',
      'total_expenses': 'कुल खर्च',
      'net_profit': 'शुद्ध लाभ',
      'total_transactions': 'कुल लेनदेन',
      'average_sale': 'औसत बिक्री',
      'today': 'आज',
      'this_week': 'इस सप्ताह',
      'this_month': 'इस महीने',
      'this_year': 'इस साल',
      
      // Billing
      'cart': 'कार्ट',
      'total': 'कुल',
      'subtotal': 'उप-कुल',
      'tax': 'कर',
      'discount': 'छूट',
      'payment_method': 'भुगतान विधि',
      'cash': 'नकद',
      'upi': 'यूपीआई',
      'card': 'कार्ड',
      'checkout': 'चेकआउट',
      'product': 'उत्पाद',
      'quantity': 'मात्रा',
      'price': 'मूल्य',
      
      // Ledger
      'customers': 'ग्राहक',
      'customer_name': 'ग्राहक का नाम',
      'phone': 'फोन',
      'email': 'ईमेल',
      'balance': 'शेष',
      'total_due': 'कुल बकाया',
      'last_transaction': 'अंतिम लेनदेन',
      'status': 'स्थिति',
      'active': 'सक्रिय',
      'inactive': 'निष्क्रिय',
      
      // Inventory
      'products': 'उत्पाद',
      'product_name': 'उत्पाद का नाम',
      'sku': 'एसकेयू',
      'category': 'श्रेणी',
      'stock': 'स्टॉक',
      'min_stock': 'न्यूनतम स्टॉक',
      'supplier': 'आपूर्तिकर्ता',
      'cost': 'लागत',
      'selling_price': 'विक्रय मूल्य',
      'low_stock': 'कम स्टॉक',
      'out_of_stock': 'स्टॉक समाप्त',
      
      // Reports
      'sales_report': 'बिक्री रिपोर्ट',
      'customer_report': 'ग्राहक रिपोर्ट',
      'inventory_report': 'इन्वेंट्री रिपोर्ट',
      'top_products': 'शीर्ष उत्पाद',
      'top_customers': 'शीर्ष ग्राहक',
      'revenue': 'राजस्व',
      'profit': 'लाभ',
      'export': 'निर्यात करें',
      
      // Settings
      'business_info': 'व्यावसायिक जानकारी',
      'business_name': 'व्यावसाय का नाम',
      'business_address': 'व्यावसाय का पता',
      'business_phone': 'व्यावसाय का फोन',
      'business_email': 'व्यावसाय का ईमेल',
      'currency': 'मुद्रा',
      'tax_rate': 'कर दर',
      'language': 'भाषा',
      'theme': 'थीम',
      'backup': 'बैकअप',
      'restore': 'पुनर्स्थापित करें',
      
      // Profile
      'user_profile': 'उपयोगकर्ता प्रोफाइल',
      'employee_dashboard': 'कर्मचारी डैशबोर्ड',
      'customer_management': 'ग्राहक प्रबंधन',
      'sign_out': 'साइन आउट',
      
      // Common Actions
      'confirm': 'पुष्टि करें',
      'are_you_sure': 'क्या आप सुनिश्चित हैं?',
      'yes': 'हाँ',
      'no': 'नहीं',
      'retry': 'पुन: प्रयास करें',
      'close': 'बंद करें',
      'done': 'हो गया',
      'next': 'अगला',
      'previous': 'पिछला',
      'finish': 'समाप्त',
      
      // Messages
      'no_data_found': 'कोई डेटा नहीं मिला',
      'loading_failed': 'लोडिंग विफल',
      'operation_successful': 'ऑपरेशन सफल',
      'operation_failed': 'ऑपरेशन विफल',
      'network_error': 'नेटवर्क त्रुटि',
      'invalid_input': 'अमान्य इनपुट',
      'permission_denied': 'अनुमति नहीं',
      
      // Currency
      'currency_symbol': '₹',
      'rupee': 'रुपया',
      'amount': 'राशि',
      
      // Time
      'yesterday': 'कल',
      'last_week': 'पिछले सप्ताह',
      'last_month': 'पिछले महीने',
      'last_year': 'पिछले साल',
    },
    
    gu: {
      // Gujarati translations
      'ok': 'બરાબર',
      'cancel': 'રદ કરો',
      'save': 'સાચવો',
      'delete': 'કાઢી નાખો',
      'edit': 'સંપાદિત કરો',
      'add': 'ઉમેરવો',
      'search': 'શોધો',
      'loading': 'લોડ થઈ રહ્યું છે...',
      'error': 'ભૂલ',
      'success': 'સફળતા',
      'dashboard': 'ડેશબોર્ડ',
      'billing': 'બિલિંગ',
      'ledger': 'લેજર',
      'inventory': 'ઇન્વેન્ટરી',
      'profile': 'પ્રોફાઇલ',
      'settings': 'સેટિંગ્સ',
      'reports': 'રિપોર્ટ્સ',
      'total_sales': 'કુલ વેચાણ',
      'total_expenses': 'કુલ ખર્ચ',
      'net_profit': 'ચોખ્ખો નફો',
      'customers': 'ગ્રાહકો',
      'products': 'ઉત્પાદનો',
      'currency_symbol': '₹',
      'rupee': 'રૂપિયા',
    },
    
    mr: {
      // Marathi translations
      'ok': 'ठीक आहे',
      'cancel': 'रद्द करा',
      'save': 'जतन करा',
      'delete': 'हटवा',
      'edit': 'संपादित करा',
      'add': 'जोडा',
      'search': 'शोधा',
      'loading': 'लोड होत आहे...',
      'error': 'त्रुटी',
      'success': 'यशस्वी',
      'dashboard': 'डॅशबोर्ड',
      'billing': 'बिलिंग',
      'ledger': 'लेजर',
      'inventory': 'इन्व्हेन्टरी',
      'profile': 'प्रोफाइल',
      'settings': 'सेटिंग्ज',
      'reports': 'अहवाल',
      'total_sales': 'एकूण विक्री',
      'total_expenses': 'एकूण खर्च',
      'net_profit': 'निव्वळ नफा',
      'customers': 'ग्राहक',
      'products': 'उत्पादने',
      'currency_symbol': '₹',
      'rupee': 'रुपया',
    },
    
    // Add other languages similarly...
    ta: { 'ok': 'சரி', 'dashboard': 'டாஷ்போர்டு', 'total_sales': 'மொத்த விற்பனை', 'currency_symbol': '₹' },
    te: { 'ok': 'సరే', 'dashboard': 'డాష్‌బోర్డ్', 'total_sales': 'మొత్త అమ్మకాలు', 'currency_symbol': '₹' },
    bn: { 'ok': 'ঠিক আছে', 'dashboard': 'ড্যাশবোর্ড', 'total_sales': 'মোট বিক্রি', 'currency_symbol': '₹' },
    kn: { 'ok': 'ಸರಿ', 'dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', 'total_sales': 'ಒಟ್ಟು ಮಾರಾಟ', 'currency_symbol': '₹' },
    ml: { 'ok': 'ശരി', 'dashboard': 'ഡാഷ്‌ബോർഡ്', 'total_sales': 'മൊത്തം വിൽപ്പനം', 'currency_symbol': '₹' },
    pa: { 'ok': 'ਠੀਕ ਹੈ', 'dashboard': 'ਡੈਸ਼ਬੋਰਡ', 'total_sales': 'ਕੁੱਲ ਵਿਕਰੀ', 'currency_symbol': '₹' },
  };

  static currentLanguage: SupportedLanguage = 'en';

  static setLanguage(language: SupportedLanguage): void {
    this.currentLanguage = language;
  }

  static getCurrentLanguage(): SupportedLanguage {
    return this.currentLanguage;
  }

  static translate(key: string, language?: SupportedLanguage): string {
    const lang = language || this.currentLanguage;
    const translations = this.TRANSLATIONS[lang];
    
    if (!translations) {
      console.warn(`Translation not found for language: ${lang}`);
      return key;
    }
    
    return translations[key] || key;
  }

  static t = (key: string, language?: SupportedLanguage): string => {
    return this.translate(key, language);
  };

  static getLanguageByCode(code: string): Language | undefined {
    return this.SUPPORTED_LANGUAGES.find(lang => lang.code === code);
  }

  static getSupportedLanguages(): Language[] {
    return this.SUPPORTED_LANGUAGES;
  }

  static isRTL(language?: SupportedLanguage): boolean {
    const lang = language || this.currentLanguage;
    const langDef = this.getLanguageByCode(lang);
    return langDef?.rtl || false;
  }

  static getCurrencySymbol(language?: SupportedLanguage): string {
    return this.t('currency_symbol', language);
  }

  static formatDate(date: Date, language?: SupportedLanguage): string {
    const lang = language || this.currentLanguage;
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };
    
    try {
      return new Intl.DateTimeFormat(lang, options).format(date);
    } catch (error) {
      return date.toLocaleDateString();
    }
  };

  static formatNumber(num: number, language?: SupportedLanguage): string {
    const lang = language || this.currentLanguage;
    
    try {
      return new Intl.NumberFormat(lang).format(num);
    } catch (error) {
      return num.toLocaleString();
    }
  };

  static formatCurrency(amount: number, language?: SupportedLanguage): string {
    const lang = language || this.currentLanguage;
    const currencySymbol = this.getCurrencySymbol(language);
    
    try {
      return `${currencySymbol}${this.formatNumber(amount, language)}`;
    } catch (error) {
      return `${currencySymbol}${amount.toLocaleString()}`;
    }
  };

  static saveLanguagePreference(language: SupportedLanguage): void {
    // In a real app, this would save to AsyncStorage or secure storage
    try {
      console.log(`Saving language preference: ${language}`);
    } catch (error) {
      console.error('Failed to save language preference:', error);
    }
  };

  static loadLanguagePreference(): SupportedLanguage {
    // In a real app, this would load from AsyncStorage or secure storage
    try {
      // Mock implementation - would load saved preference
      return 'en';
    } catch (error) {
      console.error('Failed to load language preference:', error);
      return 'en';
    }
  };

  static initializeLanguage(): void {
    const savedLanguage = this.loadLanguagePreference();
    this.setLanguage(savedLanguage);
  };
}

// React Hook for multi-language support
export const useMultiLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = React.useState<SupportedLanguage>(
    MultiLanguageService.getCurrentLanguage()
  );

  const changeLanguage = (language: SupportedLanguage) => {
    MultiLanguageService.setLanguage(language);
    MultiLanguageService.saveLanguagePreference(language);
    setCurrentLanguage(language);
  };

  const t = (key: string, language?: SupportedLanguage): string => {
    return MultiLanguageService.t(key, language);
  };

  const formatCurrency = (amount: number, language?: SupportedLanguage): string => {
    return MultiLanguageService.formatCurrency(amount, language);
  };

  const formatDate = (date: Date, language?: SupportedLanguage): string => {
    return MultiLanguageService.formatDate(date, language);
  };

  const formatNumber = (num: number, language?: SupportedLanguage): string => {
    return MultiLanguageService.formatNumber(num, language);
  };

  const getCurrencySymbol = (language?: SupportedLanguage): string => {
    return MultiLanguageService.getCurrencySymbol(language);
  };

  const isRTL = (language?: SupportedLanguage): boolean => {
    return MultiLanguageService.isRTL(language);
  };

  return {
    currentLanguage,
    changeLanguage,
    t,
    formatCurrency,
    formatDate,
    formatNumber,
    getCurrencySymbol,
    isRTL,
    supportedLanguages: MultiLanguageService.getSupportedLanguages(),
    initializeLanguage: MultiLanguageService.initializeLanguage,
  };
};
