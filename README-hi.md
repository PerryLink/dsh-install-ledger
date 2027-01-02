<div align="center">

# dsh-install-ledger

**DeepSeek Harness प्रोफ़ाइलों के लिए हैश-चेन्ड इंस्टॉल व अपग्रेड प्रोवेनेंस लेजर: बंडल स्नैपशॉट, ड्रिफ्ट जांच, SHA-256 सत्यापन और CSV/JSON निर्यात।**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | **हिन्दी** | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [मार्केट विवरण](docs/MARKET-en.md)

</div>

> **अप्रचलित (`DEPRECATED 2026-12-06`)**: यह पैकेज केवल संगतता के लिए रखा गया है और डिफ़ॉल्ट सूची से छिपा है (`listedByDefault: false`)। नए उपयोगकर्ताओं को **`dsh-policy-ledger`** अपनाना चाहिए।

`dsh-install-ledger` (Cordis पंक्ति ID `perrylink-install-ledger`) DSH प्रोफ़ाइल के इंस्टॉल बंडलों का नाम, संस्करण, `manifestHash`, `entryHash` और `missing: true` स्थिति SHA-256 हैश-चेन्ड JSONL में दर्ज करता है।

## त्वरित शुरुआत

1. CLI से स्नैपशॉट लें, सत्यापित करें और ड्रिफ्ट जांचें:

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. `install_ledger` टूल के रूप में DSH में जोड़ने के लिए (केवल संगतता रखरखाव; नए सेटअप के लिए `dsh-policy-ledger` चुनें):

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. पहला प्रॉम्प्ट आज़माएँ:

> `web` प्रोफ़ाइल के लिए `install_ledger` चलाएँ और बंडल स्नैपशॉट व हैश चेन सत्यापित करें।

## मुख्य क्षमताएँ

- **छेड़छाड़-रोधी हैश चेन**: प्रत्येक JSONL प्रविष्टि `hash = sha256(prev + canonical(base))` से जुड़ी होती है; `verify` बदलाव पकड़ता है।
- **आर्टिफैक्ट-स्तरीय प्रोवेनेंस**: नाम, संस्करण, `manifestHash`, `entryHash` और अनुपस्थित बंडलों हेतु `missing: true` दर्ज करता है।
- **ड्रिफ्ट पहचान (`check`)**: वर्तमान प्रोफ़ाइल की तुलना नवीनतम स्नैपशॉट से कर ड्रिफ्ट पर एग्ज़िट कोड `1` लौटाता है।
- **अंतर और निर्यात**: दो JSONL का `diff`, CSV/JSON `export` और DSH में `install_ledger` टूल।

## कमांड, टूल और UI

| सतह | नाम | उपयोग |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | स्नैपशॉट, इतिहास सूची, चेन सत्यापन और ड्रिफ्ट जांच |
| CLI | `dsh-install-ledger diff / export` | दो JSONL तुलना और CSV/JSON निर्यात |
| एजेंट टूल | `install_ledger` | DSH के भीतर `snapshot`, `list`, `verify` या `check` चलाना |

पूर्ण विवरण [docs/configuration.md](docs/configuration.md) में देखें।

## कॉन्फ़िगरेशन

लेजर डिफ़ॉल्ट रूप से `$DSH_HOME/install-ledger/<profile>.jsonl` में सहेजा जाता है; `cordis.patch.yml` में डिफ़ॉल्ट प्रोफ़ाइल सेट करें:

| कुंजी | डिफ़ॉल्ट | विवरण |
| --- | --- | --- |
| `profile` | `web` | `install_ledger` रनटाइम टूल द्वारा उपयोग किया जाने वाला डिफ़ॉल्ट DSH प्रोफ़ाइल |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## सुरक्षा सीमाएँ और संगतता

- **`node_modules` केवल पठन**: कोई बंडल डाउनलोड, इंस्टॉल या संशोधित नहीं करता।
- **केवल आर्टिफैक्ट प्रोवेनेंस**: मानवीय स्वीकृतियाँ दर्ज नहीं करता; अनुपस्थित बंडल `missing: true` के रूप में दिखते हैं।
- **संगतता व माइग्रेशन**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, शून्य रनटाइम निर्भरता। `2026-12-06` को अप्रचलित — `dsh-policy-ledger` पर जाएँ ([docs/family.md](docs/family.md))।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) लाइसेंस के अंतर्गत जारी। विवरण के लिए [docs/MARKET-en.md](docs/MARKET-en.md) और [docs/MARKET-zh.md](docs/MARKET-zh.md) देखें।
