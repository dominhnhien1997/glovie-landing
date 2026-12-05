/*!
 * Glovie — Giao dịch liên kết: tự đánh giá nhanh nghĩa vụ hồ sơ (Nghị định 255/2026/NĐ-CP).
 * Vanilla JS, no dependencies, no inline scripts, nothing is sent anywhere. Results are indicative only.
 * Bilingual (vi/en): follows the site language switch via the `glovie:language` event.
 */
(() => {
  'use strict';

  const form = document.getElementById('glCheck');
  const out = document.getElementById('glOut');
  if (!form || !out) return;

  const ORDER = ['has', 'dom', 'rev', 'rpt', 'ip', 'margin', 'cbcr'];
  const field = (name) => form.querySelector(`[data-q="${name}"]`);
  const value = (name) => {
    const checked = form.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : null;
  };

  const TEXT = {
    vi: {
      eyebrow: 'Kết quả dự kiến',
      note: 'Kết quả dựa trên Nghị định 255/2026/NĐ-CP, chỉ để tham khảo ban đầu. Glovie xác nhận sau khi rà soát số liệu thực tế của doanh nghiệp.',
      interest: 'Giới hạn chi phí lãi vay được trừ 30% vẫn áp dụng.',
      unsure: 'Một số câu trả lời còn “chưa chắc”, kết quả có thể thay đổi sau khi rà soát số liệu.',
      cbcr: 'Lập Báo cáo lợi nhuận liên quốc gia, nộp chậm nhất 12 tháng kể từ ngày kết thúc năm tài chính.',
      reasons: {
        rev: 'Doanh thu từ 500 tỷ đồng, vượt các ngưỡng miễn.',
        ip: 'Có doanh thu, chi phí từ tài sản vô hình nên không áp dụng ngưỡng miễn 500 tỷ đồng.',
        margin: 'Tỷ suất lợi nhuận chưa đạt mức tối thiểu của ngành.',
      },
      results: {
        start: { title: 'Bắt đầu bằng câu hỏi số 1.', text: 'Kết quả sẽ hiện ở đây ngay khi bạn chọn câu trả lời.' },
        pending: { title: 'Tiếp tục với câu hỏi tiếp theo.', text: 'Cần thêm một vài thông tin để xác định trường hợp của doanh nghiệp.' },
        none: {
          level: 'Chưa phát sinh',
          title: 'Chưa phát sinh nghĩa vụ kê khai giao dịch liên kết.',
          text: 'Nếu trong năm thật sự không có giao dịch với bên liên kết, doanh nghiệp không phải kê khai Phụ lục I.',
          items: [
            'Từ năm 2026, bên liên kết gồm cả trường hợp vay, mượn tiền của người điều hành hoặc người thân của họ từ 10% vốn góp, và chuyển nhượng từ 25% vốn góp.',
            'Nên rà soát lại sơ đồ sở hữu, khoản vay và bảo lãnh trước khi quyết toán.',
          ],
          cta: 'Trao đổi với Glovie ↗',
        },
        unsure: {
          level: 'Cần xác định',
          title: 'Bước đầu tiên là xác định đúng các bên liên kết.',
          text: 'Quan hệ liên kết có thể phát sinh qua khoản vay, bảo lãnh hoặc người điều hành, không chỉ qua sở hữu vốn.',
          items: [
            'Rà soát sở hữu trực tiếp và gián tiếp: ngưỡng 25% vốn góp, cổ đông lớn nhất nắm từ 10% cổ phần.',
            'Rà soát khoản vay, bảo lãnh và các khoản vay, mượn với người điều hành hoặc người thân của họ.',
            '“Health Check” giao dịch liên kết của Glovie trả lời câu hỏi này trong 1–2 tuần.',
          ],
          cta: 'Đặt lịch “Health Check” ↗',
        },
        A: {
          level: 'Miễn lập hồ sơ',
          title: 'Miễn kê khai Mục III, IV và miễn lập hồ sơ.',
          text: 'Doanh nghiệp vẫn kê khai Mục I (thông tin bên liên kết) và Mục II (căn cứ miễn trừ) của Phụ lục I cùng tờ khai quyết toán thuế TNDN.',
          items: ['Điều kiện phải đúng với mọi bên liên kết trong suốt năm: cùng thuế suất, không bên nào hưởng ưu đãi thuế TNDN.', '@interest'],
          cta: 'Kiểm tra cùng Glovie ↗',
        },
        B: {
          level: 'Miễn lập hồ sơ',
          title: 'Kê khai Phụ lục I, được miễn lập hồ sơ.',
          text: 'Doanh thu dưới 50 tỷ đồng và tổng giá trị giao dịch liên kết dưới 30 tỷ đồng.',
          items: [
            'Kê khai đầy đủ Phụ lục I cùng tờ khai quyết toán thuế TNDN.',
            'Theo dõi cả năm: vượt một trong hai ngưỡng thì cần xét tiếp các điều kiện miễn khác.',
            '@interest',
          ],
          cta: 'Kiểm tra cùng Glovie ↗',
        },
        C: {
          level: 'Miễn lập hồ sơ · ngưỡng mới',
          title: 'Kê khai Phụ lục I, được miễn lập hồ sơ theo ngưỡng 500 tỷ đồng.',
          text: 'Điều kiện mới của Nghị định 255: doanh thu dưới 500 tỷ đồng, không có giao dịch tài sản vô hình, tỷ suất lợi nhuận đạt mức tối thiểu của ngành.',
          items: [
            'Lưu bảng tính tỷ suất lợi nhuận và tài liệu chứng minh điều kiện miễn.',
            'Doanh nghiệp nhiều lĩnh vực: không hạch toán riêng từng lĩnh vực thì áp dụng mức tỷ suất cao nhất.',
            '@interest',
          ],
          cta: 'Kiểm tra điều kiện miễn cùng Glovie ↗',
        },
        M: {
          level: 'Cần tính tỷ suất',
          title: 'Có thể được miễn lập hồ sơ, nếu tỷ suất lợi nhuận đạt ngưỡng.',
          text: 'Cần tính tỷ suất lợi nhuận thuần trước lãi vay và thuế TNDN, không tính chênh lệch thu, chi hoạt động tài chính.',
          items: [
            'Mức tối thiểu: phân phối từ 5%, sản xuất từ 10%, gia công từ 15%.',
            'Nếu không đạt, doanh nghiệp phải lập Hồ sơ xác định giá giao dịch liên kết.',
            '@interest',
          ],
          cta: 'Nhờ Glovie tính giúp ↗',
        },
        D: {
          level: 'Phải lập hồ sơ',
          title: 'Kê khai Phụ lục I và lập Hồ sơ xác định giá giao dịch liên kết.',
          text: 'Hồ sơ quốc gia và Hồ sơ toàn cầu cần hoàn thành trước thời điểm kê khai quyết toán thuế TNDN năm 2026.',
          items: [
            'Phân tích so sánh theo thứ tự ưu tiên dữ liệu của Nghị định 255.',
            'Sẵn sàng xuất trình trong không quá 30 ngày làm việc khi cơ quan thuế yêu cầu.',
            'Tính giới hạn chi phí lãi vay 30% và phần chuyển sang kỳ sau.',
          ],
          cta: 'Đặt lịch “Health Check” ↗',
        },
      },
    },
    en: {
      eyebrow: 'Indicative result',
      note: 'Based on Decree 255/2026/ND-CP and for initial guidance only. Glovie confirms the position after reviewing the company’s actual figures.',
      interest: 'The 30% cap on deductible interest expense still applies.',
      unsure: 'Some answers are still “not sure”, so the result may change once the figures are reviewed.',
      cbcr: 'Prepare a Country-by-Country Report, due no later than 12 months after the end of the financial year.',
      reasons: {
        rev: 'Revenue of VND 500 billion or more is above every exemption threshold.',
        ip: 'Income or costs from intangible assets rule out the VND 500 billion exemption.',
        margin: 'The profit margin is below the industry minimum.',
      },
      results: {
        start: { title: 'Start with question 1.', text: 'Your result will appear here as soon as you choose an answer.' },
        pending: { title: 'Continue to the next question.', text: 'A little more information is needed to place your company in the right case.' },
        none: {
          level: 'Not yet triggered',
          title: 'No related-party disclosure obligation yet.',
          text: 'If the company genuinely had no transactions with related parties during the year, it does not need to file Appendix I.',
          items: [
            'From 2026, related parties also include loans of 10% or more of contributed capital with executives or their family members, and transfers of 25% or more of contributed capital.',
            'Review the ownership chart, loans and guarantees again before the year-end filing.',
          ],
          cta: 'Talk to Glovie ↗',
        },
        unsure: {
          level: 'To be confirmed',
          title: 'The first step is to identify related parties correctly.',
          text: 'A related-party relationship can arise through loans, guarantees or management roles, not only through ownership.',
          items: [
            'Review direct and indirect ownership: the 25% capital threshold, and a largest shareholder holding 10% or more.',
            'Review loans, guarantees and any borrowing from or lending to executives or their family members.',
            'Glovie’s related-party “Health Check” answers this question in 1–2 weeks.',
          ],
          cta: 'Book a “Health Check” ↗',
        },
        A: {
          level: 'Exempt from TP file',
          title: 'Exempt from Sections III and IV and from preparing a TP file.',
          text: 'The company still completes Section I (related-party information) and Section II (basis for exemption) of Appendix I with its annual CIT return.',
          items: ['The conditions must hold for every related party throughout the year: the same tax rate and no CIT incentives for any party.', '@interest'],
          cta: 'Check with Glovie ↗',
        },
        B: {
          level: 'Exempt from TP file',
          title: 'File Appendix I; exempt from preparing a TP file.',
          text: 'Revenue below VND 50 billion and total related-party transactions below VND 30 billion.',
          items: [
            'File Appendix I in full with the annual CIT return.',
            'Monitor through the year: if either threshold is exceeded, the other exemptions need to be considered.',
            '@interest',
          ],
          cta: 'Check with Glovie ↗',
        },
        C: {
          level: 'Exempt · new threshold',
          title: 'File Appendix I; exempt from a TP file under the VND 500 billion threshold.',
          text: 'The new Decree 255 test: revenue below VND 500 billion, no intangible-asset transactions, and a profit margin at or above the industry minimum.',
          items: [
            'Keep the margin calculation and the documents that prove the exemption.',
            'Multi-sector businesses without separate accounts per sector must meet the highest margin.',
            '@interest',
          ],
          cta: 'Check the exemption with Glovie ↗',
        },
        M: {
          level: 'Margin to be calculated',
          title: 'You may be exempt from a TP file if your margin meets the threshold.',
          text: 'Calculate the net profit margin before interest and CIT, excluding financial income and expenses.',
          items: [
            'Minimum margins: distribution 5%, manufacturing 10%, processing 15%.',
            'Below the minimum, the company must prepare transfer pricing documentation.',
            '@interest',
          ],
          cta: 'Ask Glovie to calculate it ↗',
        },
        D: {
          level: 'TP file required',
          title: 'File Appendix I and prepare transfer pricing documentation.',
          text: 'The Local File and Master File must be completed before the 2026 annual CIT return is filed.',
          items: [
            'Benchmarking that follows the Decree 255 order of data sources.',
            'Be ready to submit within 30 working days when the tax authority asks.',
            'Calculate the 30% interest cap and the amount carried forward.',
          ],
          cta: 'Book a “Health Check” ↗',
        },
      },
    },
  };

  let lang = document.documentElement.lang === 'en' ? 'en' : 'vi';
  let last = { key: 'start', opts: {} };

  function show(visible) {
    let n = 1;
    ORDER.forEach((name) => {
      const el = field(name);
      if (!el) return;
      const on = name === 'has' || visible.includes(name);
      el.hidden = !on;
      if (on) {
        const num = el.querySelector('legend b');
        if (num) num.textContent = String(n++);
      }
    });
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function render(key, opts = {}) {
    last = { key, opts };
    const T = TEXT[lang];
    const r = T.results[key];
    out.textContent = '';
    out.appendChild(el('div', 'eyebrow', T.eyebrow));
    if (r.level) out.appendChild(el('div', 'gl-level', r.level));
    out.appendChild(el('h3', '', r.title));
    out.appendChild(el('p', '', r.text));

    const items = (r.items || []).map((t) => (t === '@interest' ? T.interest : t));
    if (opts.reason) items.unshift(T.reasons[opts.reason]);
    if (opts.cbcr === 'yes') items.push(T.cbcr);
    if (opts.unsure && opts.unsure.length) items.push(T.unsure);
    if (items.length) {
      const ul = el('ul');
      items.forEach((t) => ul.appendChild(el('li', '', t)));
      out.appendChild(ul);
    }
    if (r.cta) {
      const a = el('a', 'btn', r.cta);
      a.href = '#lien-he';
      out.appendChild(a);
    }
    out.appendChild(el('small', '', T.note));
  }

  function evaluate() {
    const vis = [];
    const unsure = [];
    const done = (key, opts) => { show(vis); render(key, opts); };

    const has = value('has');
    if (!has) return done('start');
    if (has === 'no') return done('none');
    if (has === 'unsure') return done('unsure');

    vis.push('dom');
    const dom = value('dom');
    if (!dom) return done('pending');
    if (dom === 'yes') return done('A');
    if (dom === 'unsure') unsure.push('dom');

    vis.push('rev');
    const rev = value('rev');
    if (!rev) return done('pending');

    if (rev === 'ge500') {
      vis.push('cbcr');
      return done('D', { reason: 'rev', cbcr: value('cbcr'), unsure });
    }

    if (rev === 'lt50') {
      vis.push('rpt');
      const rpt = value('rpt');
      if (!rpt) return done('pending');
      if (rpt === 'yes') return done('B', { unsure });
      if (rpt === 'unsure') unsure.push('rpt');
    }

    vis.push('ip');
    const ip = value('ip');
    if (!ip) return done('pending');
    if (ip === 'yes') {
      vis.push('cbcr');
      return done('D', { reason: 'ip', cbcr: value('cbcr'), unsure });
    }
    if (ip === 'unsure') unsure.push('ip');

    vis.push('margin');
    const margin = value('margin');
    if (!margin) return done('pending');
    if (margin === 'no') {
      vis.push('cbcr');
      return done('D', { reason: 'margin', cbcr: value('cbcr'), unsure });
    }
    if (margin === 'unsure') return done('M', { unsure });
    return done('C', { unsure });
  }

  form.addEventListener('change', evaluate);
  form.addEventListener('reset', () => window.setTimeout(evaluate, 0));
  form.addEventListener('submit', (e) => e.preventDefault());
  document.addEventListener('glovie:language', (e) => {
    lang = e.detail && e.detail.lang === 'en' ? 'en' : 'vi';
    render(last.key, last.opts);
  });
  evaluate();
})();
