from .kit import *

L = dict(
    id='3-1', title='المتطابقات المثلثية', en='Trigonometric Identities',
    prev='درستُ كيفية إيجاد قيم الدوال المثلثية. (مهارة سابقة)',
    now=['أستعمل المتطابقات المثلثية لإيجاد قيم الدوال المثلثية.', 'أستعمل المتطابقات المثلثية لتبسيط العبارات.'],
    why=r'''يصمّم المهندس منحدرًا لذوي الإعاقة يمتد أفقيًّا \(4\) أمتار، ويعرف ظل زاوية ميله \(\tan\theta = 0.75\). كم يكون طول سطح المنحدر؟ لا يحتاج إلى قياس الزاوية؛ فالمتطابقة \(1 + \tan^2\theta = \sec^2\theta\) تعطيه \(\sec\theta\) مباشرة، ومنها الطول المطلوب.''',
    vocab=[
        ('المتطابقة', 'identity', 'معادلة صحيحة لجميع قيم المتغير التي يكون عندها طرفاها معرّفين.'),
        ('المتطابقة المثلثية', 'trigonometric identity', r'متطابقة تتضمن دوالًّا مثلثية، مثل \(\sin^2\theta + \cos^2\theta = 1\).'),
        ('المتطابقات النسبية', 'quotient identities', r'\(\tan\theta = \dfrac{\sin\theta}{\cos\theta}\) و \(\cot\theta = \dfrac{\cos\theta}{\sin\theta}\).'),
        ('متطابقات المقلوب', 'reciprocal identities', r'\(\csc\theta = \dfrac{1}{\sin\theta}\)، \(\sec\theta = \dfrac{1}{\cos\theta}\)، \(\cot\theta = \dfrac{1}{\tan\theta}\).'),
        ('متطابقات فيثاغورس', 'Pythagorean identities', r'\(\sin^2\theta + \cos^2\theta = 1\)، \(\tan^2\theta + 1 = \sec^2\theta\)، \(\cot^2\theta + 1 = \csc^2\theta\).'),
        ('متطابقات الزاويتين المتتامتين', 'cofunction identities', r'\(\sin(90^\circ - \theta) = \cos\theta\)، \(\cos(90^\circ - \theta) = \sin\theta\)، \(\tan(90^\circ - \theta) = \cot\theta\).'),
        ('متطابقات الدوال الزوجية والدوال الفردية', 'odd-even identities', r'\(\sin(-\theta) = -\sin\theta\)، \(\cos(-\theta) = \cos\theta\)، \(\tan(-\theta) = -\tan\theta\).'),
    ],
    idea=r'''على دائرة الوحدة تمثّل النقطة \((\cos\theta, \sin\theta)\) الزاوية \(\theta\)، ومنها نشتق كل المتطابقات الأساسية: نظرية فيثاغورس تعطي \(\sin^2\theta + \cos^2\theta = 1\)، والتماثل يعطي متطابقات الزوجية والفردية والتتام. هذه المتطابقات أدوات **لإيجاد القيم** و**لتبسيط العبارات**.''',
    steps=[
        step('المتطابقة والمتطابقات الأساسية', r'''
المعادلة \(x + 2 = 5\) صحيحة لقيمة واحدة فقط، أما المتطابقة \(2(x + 1) = 2x + 2\) فصحيحة لكل قيم \(x\).

''' + tbl(['متطابقات المقلوب', 'المتطابقات النسبية'], [
            [r'\(\sin\theta = \dfrac{1}{\csc\theta}\)، \(\csc\theta = \dfrac{1}{\sin\theta}\)', r'\(\tan\theta = \dfrac{\sin\theta}{\cos\theta}\)'],
            [r'\(\cos\theta = \dfrac{1}{\sec\theta}\)، \(\sec\theta = \dfrac{1}{\cos\theta}\)', r'\(\cot\theta = \dfrac{\cos\theta}{\sin\theta}\)'],
            [r'\(\tan\theta = \dfrac{1}{\cot\theta}\)، \(\cot\theta = \dfrac{1}{\tan\theta}\)', ''],
        ]),
             check=mcq(r'أيّ مما يأتي يساوي \(\cot\theta\)؟', [r'\(\dfrac{\cos\theta}{\sin\theta}\)', r'\(\dfrac{\sin\theta}{\cos\theta}\)', r'\(\dfrac{1}{\sin\theta}\)'], 0,
                       r'\(\cot\theta = \dfrac{1}{\tan\theta} = \dfrac{\cos\theta}{\sin\theta}\).', 'cot مقلوب tan.')),
        step('متطابقات فيثاغورس', r'''
على دائرة الوحدة، النقطة \((\cos\theta, \sin\theta)\) تبعد \(1\) عن نقطة الأصل؛ فبنظرية فيثاغورس:

''' + concept('متطابقات فيثاغورس', r'''\[ \sin^2\theta + \cos^2\theta = 1 \qquad \tan^2\theta + 1 = \sec^2\theta \qquad \cot^2\theta + 1 = \csc^2\theta \]
نحصل على الثانية بقسمة الأولى على \(\cos^2\theta\)، وعلى الثالثة بقسمتها على \(\sin^2\theta\).'''),
             ex=ex(r'إذا كان \(\sec\theta = -\dfrac{5}{3}\)، و \(90^\circ < \theta < 180^\circ\)، فأوجد \(\tan\theta\).', [
                 r'\(\tan^2\theta + 1 = \sec^2\theta = \dfrac{25}{9}\)، إذن \(\tan^2\theta = \dfrac{16}{9}\).',
                 r'\(\tan\theta = \pm\dfrac{4}{3}\).',
                 r'الزاوية في الربع الثاني حيث \(\tan\theta\) سالب.'],
                 ans=r'\(\tan\theta = -\dfrac{4}{3}\)')),
        step('إيجاد قيم الدوال المثلثية', r'''
**الخطة:** استعمل المتطابقة المناسبة لإيجاد القيمة المطلوبة، ثم حدّد **الإشارة** من الربع الذي تقع فيه الزاوية:

''' + tbl(['الربع', 'الدوال الموجبة'], [['الأول', 'جميعها'], ['الثاني', r'\(\sin\)، \(\csc\)'], ['الثالث', r'\(\tan\)، \(\cot\)'], ['الرابع', r'\(\cos\)، \(\sec\)']]),
             ex=ex(r'إذا كان \(\sin\theta = \dfrac{3}{5}\) و \(90^\circ < \theta < 180^\circ\)، فأوجد \(\cos\theta\) و \(\csc\theta\).', [
                 r'\(\cos^2\theta = 1 - \sin^2\theta = 1 - \dfrac{9}{25} = \dfrac{16}{25}\)، فـ \(\cos\theta = \pm\dfrac{4}{5}\).',
                 r'في الربع الثاني جيب التمام سالب: \(\cos\theta = -\dfrac{4}{5}\).',
                 r'\(\csc\theta = \dfrac{1}{\sin\theta} = \dfrac{5}{3}\).'],
                 ans=r'\(\cos\theta = -\dfrac{4}{5}\)، \(\csc\theta = \dfrac{5}{3}\)')),
        step('متطابقات الزاويتين المتتامتين والدوال الزوجية والفردية', r'''
''' + tbl(['الزاويتان المتتامتان', 'الزوجية والفردية'], [
            [r'\(\sin(90^\circ - \theta) = \cos\theta\)', r'\(\sin(-\theta) = -\sin\theta\)'],
            [r'\(\cos(90^\circ - \theta) = \sin\theta\)', r'\(\cos(-\theta) = \cos\theta\)'],
            [r'\(\tan(90^\circ - \theta) = \cot\theta\)', r'\(\tan(-\theta) = -\tan\theta\)'],
        ]) + r'''
\(\cos\) دالة **زوجية** (منحناها متماثل حول المحور \(y\))، أما \(\sin\) و \(\tan\) فدالتان **فرديتان**؛ تمامًا كما درست في الدرس 1-2.''',
             check=tf(r'\(\cos(-\theta) = -\cos\theta\)', False, r'جيب التمام دالة زوجية: \(\cos(-\theta) = \cos\theta\). فمثلًا \(\cos(-60^\circ) = \cos 60^\circ = \frac{1}{2}\).', r'جرّب \(\theta = 60^\circ\) في النشاط التفاعلي.')),
        step('تبسيط العبارات المثلثية', r'''
**نصائح:** حوّل كل الدوال إلى \(\sin\) و \(\cos\)، وابحث عن متطابقة فيثاغورس، واختصر العوامل المشتركة.''',
             ex=ex(r'بسّط العبارة \(\sin\theta\csc\theta - \cos^2\theta\).', [
                 r'\(\csc\theta = \dfrac{1}{\sin\theta}\)، إذن \(\sin\theta\csc\theta = 1\).',
                 r'تصبح العبارة \(1 - \cos^2\theta\).',
                 r'من متطابقة فيثاغورس: \(1 - \cos^2\theta = \sin^2\theta\).'],
                 ans=r'\(\sin^2\theta\)')),
    ],
    life=[
        ('منحدر لذوي الإعاقة', r'إذا كان \(\tan\theta = 0.75\) فإن \(\sec\theta = \sqrt{1 + 0.75^2} = 1.25\)؛ ومنحدر يمتد أفقيًّا \(4\) م يكون طول سطحه \(4 \times 1.25 = 5\) م.'),
        ('الإنشاءات', 'يستعمل النجارون والبنّاؤون العلاقات بين النسب المثلثية لحساب أطوال الأسقف المائلة من الارتفاع والامتداد الأفقي.'),
        ('الملاحة', r'متطابقة التتام \(\sin(90^\circ - \theta) = \cos\theta\) تحوّل زاوية الارتفاع إلى زاوية الميل عن الرأسي في حسابات الطيران.'),
    ],
    lab=dict(title='دائرة الوحدة والمتطابقات', goal=r'اسحب النقطة على دائرة الوحدة (أو استعمل الشريط) وراقب قيم الدوال الست، وتحقق من متطابقات فيثاغورس والتتام والزوجية والفردية لكل زاوية.',
             tasks=[r'ضع الزاوية في كل ربع، وسجّل إشارات \(\sin\) و \(\cos\) و \(\tan\).',
                    r'فعّل «أظهر \(-\theta\)»: أيّ إحداثيي النقطة تغيّرت إشارته؟ ماذا يعني ذلك؟',
                    r'عند \(\theta = 90^\circ\): لماذا يظهر \(\tan\theta\) غير معرّف؟']),
    quiz=[
        mcq(r'أيّ مما يأتي يساوي \(\tan\theta\)؟', [r'\(\dfrac{\sin\theta}{\cos\theta}\)', r'\(\dfrac{\cos\theta}{\sin\theta}\)', r'\(\dfrac{1}{\cos\theta}\)', r'\(\sin\theta\cos\theta\)'], 0,
            'هذه إحدى المتطابقات النسبية.', 'الظل = المقابل ÷ المجاور، وعلى دائرة الوحدة: الجيب ÷ جيب التمام.'),
        short(r'إذا كان \(\sin\theta = \dfrac{3}{5}\) و \(90^\circ < \theta < 180^\circ\)، فأوجد \(\cos\theta\).', r'\(\cos\theta = -\sqrt{1 - \frac{9}{25}} = -\dfrac{4}{5}\) لأن الزاوية في الربع الثاني.', r'استعمل \(\sin^2\theta + \cos^2\theta = 1\)، ثم حدّد الإشارة من الربع.', num=-0.8,
              mis=[dict(num=0.8, msg='القيمة العددية صحيحة، لكن جيب التمام سالب في الربع الثاني.')]),
        short(r'إذا كان \(\sec\theta = -\dfrac{5}{3}\) و \(90^\circ < \theta < 180^\circ\)، فأوجد \(\tan\theta\). (اكتبها كسرًا)', r'\(\tan^2\theta = \frac{25}{9} - 1 = \frac{16}{9}\)، والزاوية في الربع الثاني: \(\tan\theta = -\frac{4}{3}\).', r'استعمل \(\tan^2\theta + 1 = \sec^2\theta\).', num=-4 / 3, tol=0.004,
              mis=[dict(num=4 / 3, msg='الظل سالب في الربع الثاني.')]),
        mcq(r'بسّط العبارة \(\sin\theta\csc\theta - \cos^2\theta\).', [r'\(\sin^2\theta\)', r'\(\cos^2\theta\)', r'\(1\)', r'\(-\cos^2\theta\)'], 0,
            r'\(\sin\theta\csc\theta = 1\)، و \(1 - \cos^2\theta = \sin^2\theta\).', r'\(\csc\theta\) مقلوب \(\sin\theta\).'),
        short(r'بسّط \(\cot\theta\sec\theta\) إلى دالة مثلثية واحدة.', r'\(\dfrac{\cos\theta}{\sin\theta} \cdot \dfrac{1}{\cos\theta} = \dfrac{1}{\sin\theta} = \csc\theta\).', r'حوّل إلى \(\sin\) و \(\cos\) ثم اختصر.',
              fx='csc(t)', ph='مثال: sinθ أو cscθ', note='اكتب باستعمال sin أو cos أو tan أو sec أو csc أو cot والرمز θ.'),
        mcq(r'\(\sin(90^\circ - \theta)\) تساوي:', [r'\(\cos\theta\)', r'\(\sin\theta\)', r'\(-\sin\theta\)', r'\(\sec\theta\)'], 0,
            r'متطابقة الزاويتين المتتامتين: جيب زاوية يساوي جيب تمام متممتها.', r'جرّب \(\theta = 30^\circ\): \(\sin 60^\circ\) يساوي أي قيمة؟'),
        app(r'منحدر يمتد أفقيًّا \(4\) م، وظل زاوية ميله \(\tan\theta = 0.75\). استعمل متطابقة فيثاغورس لإيجاد طول سطح المنحدر.',
            r'\(\sec^2\theta = 1 + 0.75^2 = 1.5625\)، فـ \(\sec\theta = 1.25\)، والطول \(= 4\sec\theta = 5\) م.', r'طول السطح ÷ الامتداد الأفقي = \(\sec\theta\)، و \(\sec^2\theta = 1 + \tan^2\theta\).', num=5, unit='متر',
            mis=[dict(num=3, msg='3 م هو الارتفاع (4 × tanθ)، والمطلوب طول السطح المائل.')]),
    ],
    summary=[
        r'المقلوب: \(\csc = \frac{1}{\sin}\)، \(\sec = \frac{1}{\cos}\)، \(\cot = \frac{1}{\tan}\). النسبية: \(\tan = \frac{\sin}{\cos}\).',
        r'فيثاغورس: \(\sin^2 + \cos^2 = 1\)، \(\tan^2 + 1 = \sec^2\)، \(\cot^2 + 1 = \csc^2\).',
        r'التتام: \(\sin(90^\circ - \theta) = \cos\theta\)…، الزوجية والفردية: \(\cos(-\theta) = \cos\theta\)، \(\sin(-\theta) = -\sin\theta\).',
        'حدّد الإشارة دائمًا من ربع الزاوية.',
        'للتبسيط: حوّل إلى sin و cos، واستعمل فيثاغورس، واختصر.',
    ],
)
