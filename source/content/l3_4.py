from .kit import *
import math

s225 = math.sqrt(2 - math.sqrt(2)) / 2
R30 = 400 * math.sin(math.radians(60)) / 9.8

L = dict(
    id='3-4', title='المتطابقات المثلثية لضعف الزاوية ونصفها', en='Double-Angle and Half-Angle Identities',
    prev='درستُ إيجاد قيم الجيب وجيب التمام باستعمال المتطابقات المثلثية لمجموع زاويتين والفرق بينهما. (الدرس 3-3)',
    now=['أجد قيم الجيب وجيب التمام باستعمال المتطابقات المثلثية لضعف الزاوية.', 'أجد قيم الجيب وجيب التمام باستعمال المتطابقات المثلثية لنصف الزاوية.'],
    why=r'''يُركل لاعب الكرة بسرعة ثابتة، فتقطع مسافة أفقية \(R = \dfrac{v^2\sin 2\theta}{g}\) تعتمد على **ضعف** زاوية الركل. لهذا تكون أبعد مسافة عند \(\theta = 45^\circ\) لأن \(\sin 90^\circ = 1\) أكبر قيمة ممكنة. متطابقات ضعف الزاوية ونصفها حالات خاصة مفيدة من متطابقات المجموع.''',
    vocab=[
        ('متطابقات ضعف الزاوية', 'double-angle identities', r'صيغ لـ \(\sin 2\theta\) و \(\cos 2\theta\) و \(\tan 2\theta\) بدلالة دوال \(\theta\).'),
        ('متطابقات نصف الزاوية', 'half-angle identities', r'صيغ لـ \(\sin\frac{\theta}{2}\) و \(\cos\frac{\theta}{2}\) و \(\tan\frac{\theta}{2}\) بدلالة \(\cos\theta\).'),
        ('اشتقاق الصيغ', 'deriving formulas', r'يمكن استعمال متطابقة \(\sin(A + B)\) لإيجاد \(\sin 2\theta\) بوضع \(A = B = \theta\).'),
    ],
    idea=r'''ضعف الزاوية مجموع زاويتين متساويتين: ضع \(A = B = \theta\) في صيغ المجموع لتحصل على صيغ ضعف الزاوية. ومن صيغتي \(\cos 2\theta\) نستخرج صيغ نصف الزاوية، مع اختيار **الإشارة** حسب الربع الذي تقع فيه \(\frac{\theta}{2}\).''',
    steps=[
        step('متطابقات ضعف الزاوية', r'''
''' + concept('متطابقات ضعف الزاوية', r'''\[ \sin 2\theta = 2\sin\theta\cos\theta \]
\[ \cos 2\theta = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta \]
\[ \tan 2\theta = \frac{2\tan\theta}{1 - \tan^2\theta} \]''') + r'''
**اشتقاق:** \(\sin 2\theta = \sin(\theta + \theta) = \sin\theta\cos\theta + \cos\theta\sin\theta = 2\sin\theta\cos\theta\).''',
             ex=ex(r'إذا كان \(\sin\theta = \frac{4}{5}\) و \(90^\circ < \theta < 180^\circ\)، فأوجد \(\sin 2\theta\) و \(\cos 2\theta\).', [
                 r'\(\cos\theta = -\sqrt{1 - \frac{16}{25}} = -\frac{3}{5}\) (الربع الثاني).',
                 r'\(\sin 2\theta = 2\left(\frac{4}{5}\right)\left(-\frac{3}{5}\right) = -\frac{24}{25}\).',
                 r'\(\cos 2\theta = 1 - 2\sin^2\theta = 1 - 2\left(\frac{16}{25}\right) = -\frac{7}{25}\).'],
                 ans=r'\(\sin 2\theta = -\frac{24}{25}\)، \(\cos 2\theta = -\frac{7}{25}\)'),
             check=mcq(r'أيّ مما يأتي يساوي \(\cos 2\theta\)؟', [r'\(1 - 2\sin^2\theta\)', r'\(2\cos\theta\)', r'\(2\sin\theta\cos\theta\)'], 0,
                       r'إحدى الصور الثلاث لـ \(\cos 2\theta\).', r'ابدأ من \(\cos^2\theta - \sin^2\theta\) واستعمل فيثاغورس.')),
        step('متطابقات نصف الزاوية', r'''
''' + concept('متطابقات نصف الزاوية', r'''\[ \sin\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{2}} \qquad \cos\frac{\theta}{2} = \pm\sqrt{\frac{1 + \cos\theta}{2}} \]
\[ \tan\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}},\ \cos\theta \ne -1 \]
تُحدَّد الإشارة من الربع الذي تقع فيه **الزاوية** \(\frac{\theta}{2}\) (وليس \(\theta\)).'''),
             ex=ex(r'أوجد القيمة الدقيقة لـ \(\cos 112.5^\circ\).', [
                 r'\(112.5^\circ = \frac{225^\circ}{2}\)، و \(\cos 225^\circ = -\frac{\sqrt2}{2}\).',
                 r'\(112.5^\circ\) في الربع الثاني حيث جيب التمام سالب؛ نختار الإشارة السالبة.',
                 r'\(\cos 112.5^\circ = -\sqrt{\dfrac{1 + \left(-\frac{\sqrt2}{2}\right)}{2}} = -\sqrt{\dfrac{2 - \sqrt2}{4}}\).'],
                 ans=r'\(\cos 112.5^\circ = -\dfrac{\sqrt{2 - \sqrt2}}{2} \approx -0.3827\)')),
        step('حساب قيم بنصف الزاوية', r'''
تفيد صيغ نصف الزاوية في إيجاد القيم الدقيقة لزوايا مثل \(15^\circ\) و \(22.5^\circ\) و \(67.5^\circ\).''',
             ex=ex(r'أوجد القيمة الدقيقة لـ \(\sin 22.5^\circ\).', [
                 r'\(22.5^\circ = \frac{45^\circ}{2}\) في الربع الأول؛ الإشارة موجبة.',
                 r'\(\sin 22.5^\circ = \sqrt{\dfrac{1 - \cos 45^\circ}{2}} = \sqrt{\dfrac{1 - \frac{\sqrt2}{2}}{2}} = \sqrt{\dfrac{2 - \sqrt2}{4}}\).'],
                 ans=r'\(\sin 22.5^\circ = \dfrac{\sqrt{2 - \sqrt2}}{2} \approx 0.3827\)')),
        step('إثبات المتطابقات باستعمال ضعف الزاوية', r'''
كثيرًا ما تظهر \(2\sin\theta\cos\theta\) أو \(\cos^2\theta - \sin^2\theta\) داخل عبارة، فنستبدلها بـ \(\sin 2\theta\) أو \(\cos 2\theta\).''',
             ex=ex(r'أثبت صحة المتطابقة \((\sin\theta + \cos\theta)^2 = 1 + \sin 2\theta\).', [
                 r'نفك المربع: \(\sin^2\theta + 2\sin\theta\cos\theta + \cos^2\theta\).',
                 r'نرتب: \((\sin^2\theta + \cos^2\theta) + 2\sin\theta\cos\theta = 1 + 2\sin\theta\cos\theta\).',
                 r'\(2\sin\theta\cos\theta = \sin 2\theta\).'],
                 ans=r'\(= 1 + \sin 2\theta\) ✓')),
    ],
    life=[
        ('مدى المقذوفات', r'المدى الأفقي لجسم مقذوف بسرعة \(v\) وزاوية \(\theta\): \(R = \frac{v^2\sin 2\theta}{g}\)؛ أكبر مدى عند \(45^\circ\)، والزاويتان \(30^\circ\) و \(60^\circ\) تعطيان المدى نفسه.'),
        ('الكهرباء المتناوبة', r'القدرة في دوائر التيار المتناوب تتضمن \(\sin^2(\omega t)\)، وتحوّلها صيغة \(\cos 2\theta\) إلى \(\frac{1 - \cos 2\omega t}{2}\) لحساب متوسط القدرة.'),
        ('العمارة', r'زوايا مثل \(22.5^\circ\) (نصف \(45^\circ\)) تظهر في المضلعات الثمانية والزخارف الإسلامية، وقيمها الدقيقة تُحسب بصيغ نصف الزاوية.'),
    ],
    lab=dict(title='ضعف الزاوية ليس ضعف القيمة', goal=r'حرّك الزاوية \(\theta\) وقارن منحنى \(\sin 2\theta\) بمنحنى الخطأ الشائع \(2\sin\theta\)، وانتقل إلى «نصف الزاوية» لترى لماذا نحتاج إلى اختيار الإشارة.',
             tasks=[r'هل يتطابق منحنى \(\sin 2\theta\) مع \(2\sin\theta\cos\theta\)؟ ومع \(2\sin\theta\)؟',
                    r'في وضع نصف الزاوية: عند أي قيم لـ \(\theta\) يختلف \(\cos\frac{\theta}{2}\) عن \(+\sqrt{\frac{1 + \cos\theta}{2}}\)؟ ولماذا؟',
                    r'في وضع المقذوف: أيّ زاوية تعطي أكبر مدى؟']),
    quiz=[
        short(r'إذا كان \(\sin\theta = \frac{4}{5}\) و \(90^\circ < \theta < 180^\circ\)، فأوجد \(\sin 2\theta\).', r'\(\cos\theta = -\frac35\)، و \(\sin 2\theta = 2\cdot\frac45\cdot\left(-\frac35\right) = -\frac{24}{25}\).', r'أوجد \(\cos\theta\) أولًا مع انتباهك للإشارة.', num=-24 / 25, tol=0.002,
              mis=[dict(num=24 / 25, msg='جيب التمام سالب في الربع الثاني؛ فيكون الناتج سالبًا.'), dict(num=8 / 5, msg=r'\(\sin 2\theta \ne 2\sin\theta\)؛ استعمل \(2\sin\theta\cos\theta\).')]),
        short(r'للزاوية نفسها (\(\sin\theta = \frac45\)، الربع الثاني) أوجد \(\cos 2\theta\).', r'\(\cos 2\theta = 1 - 2\left(\frac{16}{25}\right) = -\frac{7}{25}\).', r'استعمل \(\cos 2\theta = 1 - 2\sin^2\theta\).', num=-7 / 25, tol=0.002),
        mcq(r'أيّ مما يأتي **ليس** صيغة لـ \(\cos 2\theta\)؟', [r'\(2\cos\theta\)', r'\(\cos^2\theta - \sin^2\theta\)', r'\(2\cos^2\theta - 1\)', r'\(1 - 2\sin^2\theta\)'], 0,
            r'\(2\cos\theta\) هو الخطأ الشائع؛ فمثلًا \(\cos 2(60^\circ) = -\frac12\) بينما \(2\cos 60^\circ = 1\).', 'جرّب θ = 60°.'),
        short(r'أوجد \(\sin 22.5^\circ\) لأقرب أربع منازل عشرية (أو اكتب القيمة الدقيقة).', r'\(\sqrt{\frac{1 - \cos 45^\circ}{2}} = \frac{\sqrt{2 - \sqrt2}}{2} \approx 0.3827\).', r'\(22.5^\circ = \frac{45^\circ}{2}\)، والإشارة موجبة.', num=round(s225, 4), tol=0.0006, ph='مثال: √(2-√2)/2'),
        mcq(r'عند حساب \(\cos 112.5^\circ\) بصيغة نصف الزاوية، نختار الإشارة:', ['السالبة؛ لأن 112.5° في الربع الثاني', 'الموجبة؛ لأن 225° في الربع الثالث', 'الموجبة دائمًا', 'السالبة؛ لأن 225° في الربع الثالث'], 0,
            r'الإشارة تُحدَّد من ربع \(\frac{\theta}{2} = 112.5^\circ\) (الثاني)، وجيب التمام فيه سالب.', 'انظر إلى الزاوية النصفية نفسها لا إلى θ.'),
        tf(r'\(\sin 2\theta = 2\sin\theta\) لكل الزوايا.', False, r'عند \(\theta = 90^\circ\): \(\sin 180^\circ = 0\) بينما \(2\sin 90^\circ = 2\).', 'جرّب θ = 90°.'),
        app(r'يُقذف جسم بسرعة \(20\) م/ث بزاوية \(30^\circ\). المدى الأفقي \(R = \dfrac{v^2\sin 2\theta}{9.8}\). أوجد \(R\) لأقرب جزء من مئة.', r'\(R = \frac{400\sin 60^\circ}{9.8} = \frac{400 \times 0.866}{9.8} \approx %.2f\) م.' % R30,
            r'احسب \(2\theta = 60^\circ\) أولًا، ثم \(\sin 60^\circ \approx 0.866\).', num=round(R30, 2), tol=0.03, unit='متر',
            mis=[dict(num=round(400 * 0.5 / 9.8, 2), msg=r'استعملت \(\sin 30^\circ\)؛ الصيغة فيها \(\sin 2\theta = \sin 60^\circ\).')]),
    ],
    summary=[
        r'\(\sin 2\theta = 2\sin\theta\cos\theta\).',
        r'\(\cos 2\theta = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta\).',
        r'\(\tan 2\theta = \frac{2\tan\theta}{1 - \tan^2\theta}\).',
        r'\(\sin\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{2}}\)، \(\cos\frac{\theta}{2} = \pm\sqrt{\frac{1 + \cos\theta}{2}}\)؛ الإشارة من ربع \(\frac{\theta}{2}\).',
    ],
)
