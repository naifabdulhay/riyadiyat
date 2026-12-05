from .kit import *
import math

s75 = (math.sqrt(6) + math.sqrt(2)) / 4

L = dict(
    id='3-3', title='المتطابقات المثلثية لمجموع زاويتين والفرق بينهما', en='Sum and Difference Identities',
    prev='درستُ إيجاد قيم الدوال المثلثية للزوايا. (مهارة سابقة)',
    now=['أجد قيم الجيب وجيب التمام باستعمال المتطابقات المثلثية لمجموع زاويتين والفرق بينهما.', 'أثبت صحة المتطابقات المثلثية باستعمال متطابقات المجموع والفرق.'],
    why=r'''تعرف القيم الدقيقة لجيب الزوايا الخاصة \(30^\circ\) و \(45^\circ\) و \(60^\circ\)، لكن ماذا عن \(75^\circ\) أو \(15^\circ\)؟ يمكن كتابة \(75^\circ = 45^\circ + 30^\circ\)، ثم استعمال **متطابقة المجموع** لإيجاد القيمة الدقيقة دون آلة حاسبة، وهي فكرة يعتمد عليها مهندسو الصوت في جمع الموجات.''',
    vocab=[
        ('متطابقة المجموع', 'sum identity', r'صيغة تعطي دالة مثلثية لمجموع زاويتين بدلالة دوال كل منهما، مثل \(\sin(A + B)\).'),
        ('متطابقة الفرق', 'difference identity', r'صيغة تعطي دالة مثلثية للفرق بين زاويتين، مثل \(\cos(A - B)\).'),
        ('القيمة الدقيقة', 'exact value', r'قيمة مكتوبة بالجذور والكسور دون تقريب، مثل \(\frac{\sqrt6 + \sqrt2}{4}\).'),
    ],
    idea=r'''جيب مجموع زاويتين **ليس** مجموع جيبيهما: \(\sin(45^\circ + 45^\circ) = 1\) بينما \(\sin 45^\circ + \sin 45^\circ \approx 1.41\). الصيغ الصحيحة «تمزج» الجيب وجيب التمام للزاويتين معًا.''',
    steps=[
        step('صيغ المجموع والفرق', r'''
''' + concept('متطابقات المجموع والفرق', r'''\[ \cos(A \pm B) = \cos A\cos B \mp \sin A\sin B \]
\[ \sin(A \pm B) = \sin A\cos B \pm \cos A\sin B \]
\[ \tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B} \]''') + r'''
لاحظ: في \(\cos\) تنعكس الإشارة (\(\mp\))، وفي \(\sin\) تبقى كما هي.''',
             check=tf(r'\(\sin(A + B) = \sin A + \sin B\) لكل الزوايا \(A\) و \(B\).', False,
                      r'مثال مضاد: \(\sin(30^\circ + 60^\circ) = \sin 90^\circ = 1\)، بينما \(\sin 30^\circ + \sin 60^\circ \approx 0.5 + 0.866 = 1.366\).', r'جرّب \(A = 30^\circ\) و \(B = 60^\circ\).')),
        step('إيجاد القيم الدقيقة', r'''
اكتب الزاوية مجموعًا أو فرقًا لزاويتين خاصتين، ثم عوّض بالقيم الدقيقة:

''' + tbl([r'\(\theta\)', r'\(30^\circ\)', r'\(45^\circ\)', r'\(60^\circ\)'], [
            [r'\(\sin\theta\)', r'\(\frac{1}{2}\)', r'\(\frac{\sqrt2}{2}\)', r'\(\frac{\sqrt3}{2}\)'],
            [r'\(\cos\theta\)', r'\(\frac{\sqrt3}{2}\)', r'\(\frac{\sqrt2}{2}\)', r'\(\frac{1}{2}\)'],
            [r'\(\tan\theta\)', r'\(\frac{\sqrt3}{3}\)', r'\(1\)', r'\(\sqrt3\)'],
        ]),
             ex=ex(r'أوجد القيمة الدقيقة لـ \(\sin 75^\circ\).', [
                 r'\(\sin 75^\circ = \sin(45^\circ + 30^\circ) = \sin 45^\circ\cos 30^\circ + \cos 45^\circ\sin 30^\circ\).',
                 r'\(= \dfrac{\sqrt2}{2} \cdot \dfrac{\sqrt3}{2} + \dfrac{\sqrt2}{2} \cdot \dfrac{1}{2} = \dfrac{\sqrt6}{4} + \dfrac{\sqrt2}{4}\).'],
                 ans=r'\(\sin 75^\circ = \dfrac{\sqrt6 + \sqrt2}{4} \approx 0.9659\)')),
        step('الفرق بين زاويتين وظل المجموع', r'''
الصيغ نفسها تعمل للفرق مع الانتباه للإشارات.''',
             ex=ex(r'أوجد القيمة الدقيقة لـ \(\tan 15^\circ\).', [
                 r'\(\tan 15^\circ = \tan(45^\circ - 30^\circ) = \dfrac{\tan 45^\circ - \tan 30^\circ}{1 + \tan 45^\circ\tan 30^\circ} = \dfrac{1 - \frac{\sqrt3}{3}}{1 + \frac{\sqrt3}{3}}\).',
                 r'نضرب البسط والمقام في \(3\): \(\dfrac{3 - \sqrt3}{3 + \sqrt3}\).',
                 r'نضرب في المرافق \(3 - \sqrt3\): \(\dfrac{(3 - \sqrt3)^2}{9 - 3} = \dfrac{12 - 6\sqrt3}{6}\).'],
                 ans=r'\(\tan 15^\circ = 2 - \sqrt3 \approx 0.268\)')),
        step('استعمال قيم معطاة', r'''
إذا عُلمت دالة واحدة لكل زاوية، نوجد الدوال الأخرى بمتطابقة فيثاغورس (مع الإشارة حسب الربع) ثم نعوّض في الصيغة.''',
             ex=ex(r'إذا كان \(\sin A = \frac{3}{5}\) و \(\cos B = \frac{5}{13}\)، والزاويتان في الربع الأول، فأوجد \(\sin(A + B)\).', [
                 r'\(\cos A = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}\)، و \(\sin B = \sqrt{1 - \frac{25}{169}} = \frac{12}{13}\).',
                 r'\(\sin(A + B) = \frac{3}{5}\cdot\frac{5}{13} + \frac{4}{5}\cdot\frac{12}{13} = \frac{15}{65} + \frac{48}{65}\).'],
                 ans=r'\(\sin(A + B) = \dfrac{63}{65}\)')),
        step('إثبات المتطابقات بصيغ المجموع والفرق', r'''
تُثبت متطابقات كثيرة بفك الطرف المركّب بالصيغة ثم التعويض بالقيم المعروفة.''',
             ex=ex(r'أثبت صحة المتطابقة \(\cos(180^\circ - \theta) = -\cos\theta\).', [
                 r'\(\cos(180^\circ - \theta) = \cos 180^\circ\cos\theta + \sin 180^\circ\sin\theta\).',
                 r'\(\cos 180^\circ = -1\) و \(\sin 180^\circ = 0\): \(= -\cos\theta + 0\).'],
                 ans=r'\(= -\cos\theta\) ✓')),
    ],
    life=[
        ('الموجات الصوتية', r'عند تداخل موجتين صوتيتين يُجمع تأثيرهما، وتساعد صيغ المجموع على كتابة الموجة الناتجة بصورة \(A\sin(x + \varphi)\).'),
        ('الإنشاءات والمساحة', r'يحسب المسّاح ميل خط بزاوية \(75^\circ\) بالقيمة الدقيقة \(\tan 75^\circ = 2 + \sqrt3\) دون الاعتماد على جداول.'),
        ('الحاسوب', 'تستعمل برامج تدوير الصور صيغ المجموع لحساب موقع كل نقطة بعد تدويرها زاوية إضافية.'),
    ],
    lab=dict(title='اجمع زاويتين', goal=r'غيّر الزاويتين \(A\) و \(B\)، وقارن \(\sin(A + B)\) و \(\cos(A + B)\) المحسوبين مباشرة بنتيجة الصيغة، وبالخطأ الشائع \(\sin A + \sin B\).',
             tasks=[r'اجعل \(A = 45^\circ\) و \(B = 30^\circ\): هل يساوي الناتج \(\frac{\sqrt6 + \sqrt2}{4} \approx 0.966\)؟',
                    'اختر «الفرق» وتحقق من cos 15°.',
                    r'متى يتساوى \(\sin(A + B)\) مع \(\sin A + \sin B\)؟ جرّب \(B = 0\).']),
    quiz=[
        mcq(r'ما القيمة الدقيقة لـ \(\sin 75^\circ\)؟', [r'\(\dfrac{\sqrt6 + \sqrt2}{4}\)', r'\(\dfrac{\sqrt6 - \sqrt2}{4}\)', r'\(\dfrac{\sqrt2 + 1}{2}\)', r'\(\dfrac{\sqrt3 + 1}{2}\)'], 0,
            r'\(\sin(45^\circ + 30^\circ) = \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2} + \frac{\sqrt2}{2}\cdot\frac12\).', r'\(75^\circ = 45^\circ + 30^\circ\)، واستعمل صيغة \(\sin(A + B)\).',
            fb=[None, r'هذه قيمة \(\sin 15^\circ\) (الفرق لا المجموع).', r'هذا \(\sin 45^\circ + \sin 30^\circ\): الخطأ الشائع.', None]),
        short(r'أوجد قيمة \(\cos 15^\circ\) لأقرب أربع منازل عشرية (أو اكتب القيمة الدقيقة).', r'\(\cos(45^\circ - 30^\circ) = \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2} + \frac{\sqrt2}{2}\cdot\frac12 = \frac{\sqrt6 + \sqrt2}{4} \approx 0.9659\).',
              r'\(\cos(A - B) = \cos A\cos B + \sin A\sin B\).', num=round(s75, 4), tol=0.0006, ph='مثال: (√6+√2)/4'),
        short(r'إذا كان \(\sin A = \frac{3}{5}\) و \(\cos B = \frac{5}{13}\) والزاويتان في الربع الأول، فأوجد \(\sin(A + B)\).', r'\(\frac{3}{5}\cdot\frac{5}{13} + \frac{4}{5}\cdot\frac{12}{13} = \frac{63}{65}\).',
              r'أوجد \(\cos A\) و \(\sin B\) أولًا بفيثاغورس.', num=63 / 65, tol=0.002, ph='مثال: 12/13',
              mis=[dict(num=-33 / 65, msg=r'هذا \(\sin(A - B)\)؛ في المجموع نجمع الحدين.')]),
        mcq(r'\(\cos(A - B)\) تساوي:', [r'\(\cos A\cos B + \sin A\sin B\)', r'\(\cos A\cos B - \sin A\sin B\)', r'\(\sin A\cos B - \cos A\sin B\)', r'\(\cos A - \cos B\)'], 0,
            r'في صيغ \(\cos\) تنعكس الإشارة: الفرق يعطي \(+\).', r'تذكّر \(\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B\).'),
        tf(r'\(\sin(A + B) = \sin A + \sin B\).', False, r'\(\sin(30^\circ + 60^\circ) = 1\) بينما \(\sin 30^\circ + \sin 60^\circ \approx 1.366\).', 'جرّب زاويتين تعرف قيمهما.'),
        short(r'أوجد \(\tan 15^\circ\) لأقرب ثلاث منازل عشرية (أو اكتب القيمة الدقيقة).', r'\(\tan(45^\circ - 30^\circ) = 2 - \sqrt3 \approx 0.268\).', r'\(\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A\tan B}\).',
              num=round(2 - math.sqrt(3), 3), tol=0.0012, ph='مثال: 2-√3'),
        mcq(r'\(\cos(180^\circ - \theta)\) تساوي:', [r'\(-\cos\theta\)', r'\(\cos\theta\)', r'\(\sin\theta\)', r'\(-\sin\theta\)'], 0,
            r'\(\cos 180^\circ\cos\theta + \sin 180^\circ\sin\theta = -\cos\theta\).', r'فك بالصيغة، وعوّض \(\cos 180^\circ = -1\) و \(\sin 180^\circ = 0\).'),
    ],
    summary=[
        r'\(\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B\).',
        r'\(\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B\).',
        r'\(\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}\).',
        r'لإيجاد قيم دقيقة: اكتب الزاوية مجموعًا أو فرقًا لزوايا خاصة (30°، 45°، 60°، 90°…).',
        'جيب المجموع ليس مجموع الجيوب.',
    ],
)
