from .kit import *
import math

L = dict(
    id='5-2', title='المتجهات في المستوى الإحداثي', en='Vectors in the Coordinate Plane',
    prev='درستُ العمليات على المتجهات باستعمال مقياس الرسم. (الدرس 5-1)',
    now=['أجري العمليات على المتجهات في المستوى الإحداثي، وأمثّلها بيانيًّا.', 'أكتب المتجه باستعمال متجهي الوحدة.'],
    why=r'''تطير طائرة شرقًا بسرعة \(300\) كم/س، وتهب الرياح شمالًا بسرعة \(40\) كم/س. حساب المسار بالرسم والمسطرة بطيء وغير دقيق؛ أما إذا كتبنا كل سرعة بـ**صورتها الإحداثية** \(\langle 300, 0 \rangle\) و \(\langle 0, 40 \rangle\) فيكفي أن نجمع المركبات: \(\langle 300, 40 \rangle\).''',
    vocab=[
        ('الصورة الإحداثية', 'component form', r'كتابة المتجه بمركبتيه الأفقية والرأسية: \(\vec{v} = \langle a, b \rangle\).'),
        ('متجه الوحدة', 'unit vector', r'متجه طوله \(1\)؛ ونحصل على متجه وحدة في اتجاه \(\vec{v}\) بقسمته على طوله: \(\dfrac{\vec{v}}{|\vec{v}|}\).'),
        ('متجها الوحدة القياسيان', 'standard unit vectors', r'\(\vec{i} = \langle 1, 0 \rangle\) و \(\vec{j} = \langle 0, 1 \rangle\).'),
        ('توافق خطي', 'linear combination', r'كتابة المتجه على الصورة \(a\vec{i} + b\vec{j}\).'),
    ],
    idea=r'''في المستوى الإحداثي يكفي عددان لوصف أي متجه: \(\langle a, b \rangle\). عندها تصبح العمليات حسابية بسيطة: نجمع المركبات المتناظرة، ونضرب كل مركبة في العدد، ونحسب الطول بنظرية فيثاغورس \(|\vec{v}| = \sqrt{a^2 + b^2}\).''',
    steps=[
        step('الصورة الإحداثية وطول المتجه', r'''
''' + concept('الصورة الإحداثية للمتجه', r'''المتجه الذي بدايته \(A(x_1, y_1)\) ونهايته \(B(x_2, y_2)\): \[ \overrightarrow{AB} = \langle x_2 - x_1,\ y_2 - y_1 \rangle \]
وطوله \(|\overrightarrow{AB}| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\).'''),
             ex=ex(r'أوجد الصورة الإحداثية وطول المتجه \(\overrightarrow{AB}\) حيث \(A(-4, 2)\) و \(B(3, -5)\).', [
                 r'\(\overrightarrow{AB} = \langle 3 - (-4),\ -5 - 2 \rangle = \langle 7, -7 \rangle\).',
                 r'\(|\overrightarrow{AB}| = \sqrt{7^2 + (-7)^2} = \sqrt{98} = 7\sqrt2\).'],
                 ans=r'\(\langle 7, -7 \rangle\) وطوله \(7\sqrt2 \approx 9.9\)')),
        step('العمليات على المتجهات', r'''
إذا كان \(\vec{a} = \langle a_1, a_2 \rangle\) و \(\vec{b} = \langle b_1, b_2 \rangle\) و \(k\) عددًا حقيقيًّا:
\[ \vec{a} + \vec{b} = \langle a_1 + b_1,\ a_2 + b_2 \rangle \qquad \vec{a} - \vec{b} = \langle a_1 - b_1,\ a_2 - b_2 \rangle \qquad k\vec{a} = \langle ka_1,\ ka_2 \rangle \]''',
             ex=ex(r'إذا كان \(\vec{u} = \langle -3, 2 \rangle\) و \(\vec{v} = \langle 2, 4 \rangle\)، فأوجد \(2\vec{u} - \vec{v}\).', [
                 r'\(2\vec{u} = \langle -6, 4 \rangle\).',
                 r'\(2\vec{u} - \vec{v} = \langle -6 - 2,\ 4 - 4 \rangle\).'],
                 ans=r'\(\langle -8, 0 \rangle\)')),
        step('متجه الوحدة والتوافق الخطي', r'''
متجه الوحدة في اتجاه \(\vec{v}\): \(\vec{u} = \dfrac{\vec{v}}{|\vec{v}|}\). وأي متجه \(\langle a, b \rangle\) يمكن كتابته **توافقًا خطيًّا** لمتجهي الوحدة القياسيين: \(\langle a, b \rangle = a\vec{i} + b\vec{j}\).''',
             ex=ex(r'أوجد متجه وحدة في اتجاه \(\vec{v} = \langle -2, 3 \rangle\)، واكتب \(\vec{v}\) توافقًا خطيًّا لـ \(\vec{i}\) و \(\vec{j}\).', [
                 r'\(|\vec{v}| = \sqrt{4 + 9} = \sqrt{13}\).',
                 r'\(\vec{u} = \dfrac{1}{\sqrt{13}}\langle -2, 3 \rangle = \left\langle -\dfrac{2}{\sqrt{13}},\ \dfrac{3}{\sqrt{13}} \right\rangle \approx \langle -0.55, 0.83 \rangle\).',
                 r'\(\vec{v} = -2\vec{i} + 3\vec{j}\).'],
                 ans=r'تحقّق: طول \(\vec{u}\) يساوي \(1\)'),
             check=mcq(r'ما متجه الوحدة في اتجاه \(\langle 3, 4 \rangle\)؟', [r'\(\left\langle \frac35, \frac45 \right\rangle\)', r'\(\langle 1, 1 \rangle\)', r'\(\left\langle \frac13, \frac14 \right\rangle\)'], 0,
                       r'الطول \(5\)؛ نقسم كل مركبة على \(5\).', 'اقسم على طول المتجه لا على كل مركبة بنفسها.')),
        step('زاوية الاتجاه', r'''
إذا كان \(\vec{v} = \langle a, b \rangle\) يصنع الزاوية \(\theta\) مع الاتجاه الموجب للمحور \(x\)، فإن \(\tan\theta = \dfrac{b}{a}\) (مع تعديل الزاوية حسب الربع)، و \(\vec{v} = \langle |\vec{v}|\cos\theta,\ |\vec{v}|\sin\theta \rangle\).''',
             ex=ex(r'أوجد الصورة الإحداثية لمتجه طوله \(10\) وزاوية اتجاهه \(120^\circ\).', [
                 r'\(\langle 10\cos 120^\circ,\ 10\sin 120^\circ \rangle\).',
                 r'\(\cos 120^\circ = -\frac12\) و \(\sin 120^\circ = \frac{\sqrt3}{2}\).'],
                 ans=r'\(\langle -5,\ 5\sqrt3 \rangle \approx \langle -5, 8.66 \rangle\)')),
    ],
    life=[
        ('الطيران والرياح', r'سرعة الطائرة \(\langle 300, 0 \rangle\) والرياح \(\langle 0, 40 \rangle\)؛ المحصلة \(\langle 300, 40 \rangle\) وطولها \(\sqrt{300^2 + 40^2} \approx 302.7\) كم/س.'),
        ('الألعاب الإلكترونية', 'تُحرَّك الشخصيات في الألعاب بجمع متجه السرعة إلى موقعها في كل لحظة؛ كل حركة مجموع مركبات.'),
        ('الملاحة البحرية', 'تُحوَّل اتجاهات الإبحار إلى صورة إحداثية لجمع مراحل الرحلة وحساب الموقع النهائي.'),
    ],
    lab=dict(title='المتجهات على الشبكة', goal=r'اسحب رأسي \(\vec{u}\) و \(\vec{v}\) على الشبكة، واختر العملية، وراقب الصورة الإحداثية والطول وزاوية الاتجاه ومتجه الوحدة.',
             tasks=[r'اجعل \(\vec{u} = \langle 3, 4 \rangle\): ما طوله؟ وما متجه الوحدة في اتجاهه؟',
                    r'اختر \(2\vec{u} - \vec{v}\) وتحقق من الحساب يدويًّا.',
                    'ضع متجهًا في كل ربع، وتأكد من زاوية الاتجاه.']),
    quiz=[
        fill(r'إذا كان \(A(-4, 2)\) و \(B(3, -5)\)، فأكمل الصورة الإحداثية للمتجه \(\overrightarrow{AB}\):', r'المركبة الأفقية = [[0]]، والمركبة الرأسية = [[1]].',
             [B(num=7), B(num=-7)], r'\(\langle 3 - (-4),\ -5 - 2 \rangle = \langle 7, -7 \rangle\).', 'النهاية ناقص البداية.'),
        short(r'ما طول المتجه \(\langle 7, -7 \rangle\) لأقرب جزء من عشرة؟', r'\(\sqrt{49 + 49} = 7\sqrt2 \approx 9.9\).', r'\(|\vec{v}| = \sqrt{a^2 + b^2}\).', num=round(7 * math.sqrt(2), 1), tol=0.06, ph='مثال: 7√2 أو 9.9'),
        point(r'إذا كان \(\vec{u} = \langle 1, 2 \rangle\) و \(\vec{v} = \langle 3, 1 \rangle\)، فاضغط على نقطة نهاية \(2\vec{u} - \vec{v}\) في الوضع القياسي.', (-1, 3),
              r'\(2\vec{u} = \langle 2, 4 \rangle\)، ثم \(\langle 2 - 3, 4 - 1 \rangle = \langle -1, 3 \rangle\).', 'اضرب ثم اطرح المركبات المتناظرة.', view=(-5, 5, -2, 6), segs=[(0, 0, 1, 2, 1), (0, 0, 3, 1, 1)]),
        match('طابق كل متجه بصورته الإحداثية مع كتابته توافقًا خطيًّا:', [r'\(\langle 4, -1 \rangle\)', r'\(\langle -4, 1 \rangle\)', r'\(\langle 0, 5 \rangle\)', r'\(\langle 5, 0 \rangle\)'],
              [r'\(4\vec{i} - \vec{j}\)', r'\(-4\vec{i} + \vec{j}\)', r'\(5\vec{j}\)', r'\(5\vec{i}\)'], r'\(\langle a, b \rangle = a\vec{i} + b\vec{j}\).', 'المركبة الأولى معامل i، والثانية معامل j.'),
        short(r'ما زاوية اتجاه المتجه \(\langle -3, 3 \rangle\) بالدرجات (بين \(0^\circ\) و \(360^\circ\))؟', r'\(\tan\theta = \frac{3}{-3} = -1\)، والمتجه في الربع الثاني؛ إذن \(\theta = 135^\circ\).', r'حدّد الربع أولًا: المركبة الأفقية سالبة والرأسية موجبة.', num=135,
              mis=[dict(num=-45, msg=r'الآلة الحاسبة تعطي \(-45^\circ\)، لكن المتجه في الربع الثاني؛ أضف \(180^\circ\).'), dict(num=45, msg='45° في الربع الأول، والمتجه في الربع الثاني.')]),
        error(r'أوجد طالب طول المتجه \(\langle -6, 8 \rangle\). في أي خطوة أخطأ؟', [r'\(|\vec{v}| = \sqrt{(-6)^2 + 8^2}\)', r'\(= \sqrt{-36 + 64}\)', r'\(= \sqrt{28} \approx 5.29\)'], 1,
              r'\((-6)^2 = 36\) وليس \(-36\)؛ فالطول \(\sqrt{100} = 10\).', 'مربع العدد السالب موجب.'),
        multi(r'اختر كل المتجهات التي طولها \(1\) (متجهات وحدة):', [r'\(\langle 0, -1 \rangle\)', r'\(\left\langle \frac35, -\frac45 \right\rangle\)', r'\(\langle 1, 1 \rangle\)', r'\(\left\langle \frac{\sqrt2}{2}, \frac{\sqrt2}{2} \right\rangle\)', r'\(\left\langle \frac12, \frac12 \right\rangle\)'], [0, 1, 3],
              r'احسب \(\sqrt{a^2 + b^2}\) لكل متجه: الصحيح ما يعطي \(1\). أما \(\langle 1, 1 \rangle\) فطوله \(\sqrt2\)، و \(\langle \frac12, \frac12 \rangle\) طوله \(\frac{\sqrt2}{2}\).', 'لا يكفي أن تكون المركبات صغيرة؛ احسب الطول.'),
        app(r'تطير طائرة شرقًا بسرعة \(300\) كم/س، وتهب الرياح شمالًا بسرعة \(40\) كم/س. ما سرعة الطائرة الفعلية لأقرب جزء من عشرة؟', r'\(\langle 300, 40 \rangle\)، وطوله \(\sqrt{90000 + 1600} \approx 302.7\) كم/س.', 'اكتب كل سرعة بصورة إحداثية واجمعهما ثم احسب الطول.',
            num=round(math.hypot(300, 40), 1), tol=0.06, unit='كم/س', mis=[dict(num=340, msg='جمعت الطولين مباشرة؛ اجمع المركبات ثم احسب الطول.')]),
    ],
    summary=[
        r'\(\overrightarrow{AB} = \langle x_2 - x_1, y_2 - y_1 \rangle\)، وطوله \(\sqrt{a^2 + b^2}\).',
        'نجمع المتجهات ونطرحها ونضربها في عدد مركبةً مركبة.',
        r'متجه الوحدة \(\frac{\vec{v}}{|\vec{v}|}\)، و \(\langle a, b \rangle = a\vec{i} + b\vec{j}\).',
        r'\(\vec{v} = \langle |\vec{v}|\cos\theta, |\vec{v}|\sin\theta \rangle\)، وحدّد زاوية الاتجاه حسب الربع.',
    ],
)
