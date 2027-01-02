---
title: Using Not Another Business System
description: What the Workspace can do today, how an order moves through it, how to work with the assistant and where to find the administration.
locale: en
slug: using-nabs
translationKey: using-nabs
order: 7
audience: user
---

Use the search at the top (**Ctrl K**) to find an **Article** by name or **Article no.**, open an order or ask the assistant a question. For direct navigation, choose a module and then a section in the left sidebar. On a phone, open **Menu**. The browser tab shows the current page, such as “Workspace · NABS”.

You only see the modules and sections your role allows.

## New here?

**In a new company** the start page shows **Set up your company**: company details and logo, colleagues, articles and customers, the warehouse, e-mail and the first quotation. What is done is ticked off by itself. You can work on anything else at any time, or **Hide** the list. You find it again under **Administration → Setup**.

- **On your own?** At **Invite colleagues**, choose **I work alone**. The step is then done for the whole company, on every device. You can still invite somebody later.
- **Invoices:** At **Company details and logo**, enter your tax number or VAT ID too. Without one of them you cannot issue an invoice. If you come from another system, enter at **Next invoice number** in the letterhead where your numbers continue. That works until the first invoice.
- **Articles and stock** come from [one single file](#read-in-articles-and-opening-stock).

**Guided flows** lead you step by step through the real screens, for example **From calculation to quotation**, **From quotation to invoice** or **From delivery to shelf**. You find them in the help in the bar on the right. With **I do it myself** the flow marks what comes next and continues once you have saved. In a demo, **Show me** fills in the screens for you and saves.

## The start page

The start page (**Workspace**) shows what needs doing today.

- **Today** names what is stuck or due, such as a blocked order, an overdue purchase order or an invoice to pay. Each entry has a button for the next step. You see the view of your role; people with several switch between **Management**, **Sales**, **Purchasing**, **Warehouse** and **Production**.
- **My tasks** lists the next steps that are yours, with due dates and overdue ones marked. A click opens the record. There is no “done” button: once you do the step, the task goes away.

If you share an area with colleagues, you also see **Open in my area** with **Take over** and, collapsed, **With colleagues**. Hand a task you took over back with **Give back to the area**.

When you are away, choose **Away …** in the account menu, then **Mark as away**, optionally with your last day away. The tasks you took over are open in your area again. **I am back** ends the absence. The menu entry appears when you share an area with others. Administrators can also mark other people away under **Administration → Users**.

## Where to find what

| Module          | Sections                                                                                            |
| --------------- | --------------------------------------------------------------------------------------------------- |
| Workspace       | Start page with **Today** and **My tasks**                                                          |
| Order flow      | Every open customer order as a board, by stage                                                      |
| Master data     | Articles, Article classes, Business partners, Import, **Check master data**                         |
| Sales           | [Calculations](../calculate-and-quote/), Quotations, Orders, Invoices                               |
| Manufacturing   | BOM Explorer, your own production, **Workload**                                                     |
| Purchase orders | Purchase orders, Supplier invoices, Reorder, New purchase order for stock                           |
| Finance         | Open items, Bank statement, Export for the tax advisor                                              |
| Warehouses      | Warehouses, [Goods receipts](../goods-receipt/), Kanban replenishment, Correct stock, **Stock age** |
| Service         | **Service cases** and **Delivered products**                                                        |
| Documents       | Documents, **Unassigned** for files without a record, **Emails**                                    |
| Administration  | See [below](#administration)                                                                        |

If your company only trades (set under **Administration → Companies**), **Manufacturing** is not shown. If you work in several companies, switch at the top of the sidebar.

## An order from start to finish

1. **Quotation:** Write a quotation under **Sales → Quotations**, or [calculate it first](../calculate-and-quote/). Keep what you calculate again and again with **Save as template**; a new calculation takes the packages and costs from it at the prices of today. Review the lines and prices and issue it. If you write it from the calculation again later, NABS asks before a discount, a text or a price changed by hand in the offer is lost. You see the total of each line while you type. If the price of an article is 0 or far from the catalog price, the quotation points it out.
2. **Order:** When the customer accepts, choose **Accept and create order** on the quotation. It records the acceptance and creates the confirmed order. Create an order without a quotation directly under **Sales → Orders**.
3. **Purchasing:** On the order, check which quantities are reserved and what is missing. Review the proposed purchases by supplier, then create drafts. Issuing a purchase order is a separate action. The order shows its purchase orders and warns you when a part arrives after the customer’s date.
4. **Goods receipt:** Find the delivery by supplier, article or order number. The confirmation number of the supplier works too. If everything is there, one click books it all onto the proposed shelves. Otherwise drag each article onto its shelf, or tap it; what is missing stays open. Add the delivery note as a photo or PDF if you like. [Goods receipts](../goods-receipt/) shows each booking and what is still open.
5. **Assembly:** If you build the article yourself, create the assembly order on the order and **report** the machine **finished** there (see [below](#your-own-assembly)).
6. **Delivery:** On the order, choose **Deliver…** and enter what leaves the warehouse now, shipped or handed over at the counter. For articles tracked by serial number, enter the numbers there. The delivery note and the **Label** for the parcel open from the delivery. There you can also add the tracking number of the parcel service.
7. **Invoice:** On the order, choose **Create invoice**. It bills everything delivered or done that is not billed yet; **Bill only some of them** lets you choose. Before you issue it, you see what the customer pays, incl. VAT, and what the e-invoice still lacks, such as the customer’s address. Name and address come from the customer’s current data. **Issue invoice** creates it.

   For services sold by the hour, **Mark done** asks how many hours go on the invoice. Hours recorded on the order are shown next to it.

8. **Payment:** Open the invoice under **Sales → Invoices** and choose **Record payment**. A partial payment leaves the rest open. If the customer deducted the cash discount, confirm that the rest is the discount, and the invoice is paid. If a payment was recorded by mistake, choose **Take back** and give a reason; it stays visible, struck through.

The invoice also offers **Open PDF**, **Download e-invoice (XML)** and **Send to customer**. When it is overdue, **Send payment reminder** prepares a friendly mail that you read and send. In the same way you ask about an overdue purchase order with **Ask for the delivery date** and about an unanswered quotation with **Follow up**. The invoice list filters by **Open**, **Overdue** and **Paid**.

An issued invoice is never changed. If it is wrong, choose **Cancel invoice** in the three-dot menu and give the reason. The customer gets an **Invoice cancellation** with its own number over the same amount, as PDF and as e-invoice, and you can invoice the delivery again. If the price was wrong, correct it on the order first with **Edit details**. A cancellation always covers the whole invoice and cannot be undone. While a payment is recorded, it is not possible; if it was entered by mistake, take it back first. If the customer did pay, credit the amount instead.

### Credit a part of an invoice

If only a part is wrong or you grant a reduction, choose **Credit a part** in the same menu. Enter pieces or an amount per line, and the reason. The customer gets a credit note as PDF and as e-invoice, and less of the invoice is open. **Send to customer** mails it right away. If they already paid more than that, the invoice shows **To pay back**; **Record money paid back** records that the money went back. An invoice credited in part can no longer be cancelled.

### Cash discount

Enter **Cash discount in %** and **Discount period in days** at the customer. New orders take it over, and you can change or clear it when you issue the invoice. If the payment comes after the last day, you decide whether to grant the discount anyway.

### Progress and final invoices

To bill a part before the delivery, choose **Bill in advance** on the order, or **A part in advance** under **Create invoice**. Enter a percentage of the order or an amount. Later invoices deduct it with its VAT and name its invoice number. Ask your tax advisor whether and when to bill tax-free deliveries in advance.

### Invoice without an order

Bill remote support or a repair directly: under **Sales → Invoices** choose **New invoice**, then the customer and the services by the hour or as a flat rate. You can add the service period. You see the amount before you issue it. If it changes in the meantime, nothing is issued and you see the new amount first; this holds for every invoice. Payment, credit note and export work as for every other invoice. Goods are still billed from their order, because they need a delivery.

### Recurring invoices

Keep subscriptions, licences and maintenance contracts under **Sales → Recurring invoices**: customer, services, every month, quarter or year, a start and, if you like, an end. When a period starts, the invoice shows under **Today**. Check it and choose **Issue invoice**; nothing is issued or sent by itself. The invoice names the service period, and no period is billed twice. With **End** you name the last day. It also tells up to which day everything is billed. If several periods are open, the list says so.

For a maintenance contract you can choose the **Products in this contract**. When work on one of them is recorded or billed, you see that it has a contract. Nothing is blocked. In the product file, **Create contract** starts a contract for exactly this product.

### Order number and building site

You enter the customer’s order number with a new order. On the order, **Edit details** changes it and adds another place of delivery, such as a building site. The search at the top finds the order by this number, and a purchase order by the supplier’s number. This also works after the delivery. If the customer wrote it in a mail, NABS already suggests it when you create the order; you confirm it. The order number then appears on the order confirmation, delivery note, invoice and e-invoice. Delivery notes and invoices already issued stay as they are.

On a record, the breadcrumb and process bar (Quotation → Order → Reservation → Delivery → Invoice) stay above the work. On wide screens the steps stay beside it, on narrow screens they move above it.

## Working time

Working time shows you how many hours go into an order. It is not a time clock. Each company switches it on for itself, under **Administration → Companies**, at **What do you use?** with **Record working time**. If you switch it off again, it only disappears; nothing is deleted.

Time always belongs to an order, an assembly order, a service case or an assembly you build beforehand. You say what you are working on. That runs until you say something else:

- On the order, assembly order or service case, click **I am working on this**. Next to it you see how many hours are recorded so far.
- Or click the timer at the top. Type an order number or the customer's name and choose the order, assembly order or service case. You find an assembly by its article number or name. **Go on with** lists what you worked on lately.
- Or write it into the search or to the assistant: "I'm working on SO-12", "Done for today". On an order's page, "I'm working on this" is enough.

While something runs, the order and the time are shown at the timer at the top. If an order has work steps, you can also choose one of them, such as milling. That is optional. When you start something else, what was running ends by itself. For a break or the end of the day, choose **Stop**.

### Your week

**Working time** in the sidebar shows your week, with a column and the hours for each day. Beside it are your **Favourites** and what you worked on lately; the search finds any other order by number, customer or article.

1. Drag the card onto the day. On a phone, choose the day and tap the card.
2. Choose **2 h**, **4 h** or **8 h**, or type another duration, such as 1:30 or 45 min.

The star keeps an order in your favourites. The arrows take you through the weeks, and **List** shows the same week as a table.

### Correct your times

Click a block to change its order, work step, duration, day or note, or to remove it. You can also drag it to another day. This works at any time. If you click what is running right now, you say how long you have been working on it; it then goes on running. A day has at most 24 hours, and you cannot record anything on a day to come.

Or tell the assistant: "That was only 50 minutes", "Yesterday 3 hours on SO-3". It prepares the change, you apply it. If something ran for twelve hours or more, **Working time** asks how long it really was.

Hours on an assembly order also count for its sales order; hours on an assembly alone do not. Only people with the permission see the times of others, with **Show everybody**. With a permission of its own, a foreman for example can correct them too. The entry then shows what it said before and who changed it. If you remove a time that somebody else corrected, it stays with 0 minutes and its history. If something in your own times does not fit the plan, the workload shows it under **Please check**, if you may see the workload.

## Your own assembly

The assembly order shows which parts are reserved and which are missing. The list is sorted by delivery date and shows under **Can be built** how many pieces the parts at hand allow. When a machine is built, choose **Report finished**. Inventory books the parts out and the machine in, reserved for its order. Pieces that others or a machine report show up in the open assembly order by themselves within seconds. The same goes for a quantity somebody changes in the sales order: the assembly order then says that more or fewer pieces are needed.

**Is a part still missing?** You see which one when you report. If the machine is finished anyway, choose **Finish anyway**. It can be delivered right away, and purchasing still sees what is missing. Once the part is there, choose **Parts fitted** on the same assembly order; that books it out.

**Reported finished by mistake?** Under **Finished pieces**, take the report back with the arrow next to it, all of it or some, and enter a reason. The piece leaves the stock, its parts come back and are reserved for this order again. The serial number and product file stay: the next report finishes them. The original report remains visible. Once the piece is delivered or built in, this is no longer possible. You need the rights to create assembly orders and to report them finished.

**Building fewer after all?** Choose **Stop building the rest** and enter how many pieces it will be in all. Finished pieces and started product files stay; the parts for the others are free again. If nothing is built yet, **0** cancels the assembly order.

**Build an assembly beforehand:** If the machine contains an assembly of your own, choose **Build beforehand** next to it. It gets its own assembly order, goes into stock when finished and is built in later.

**Serial numbers and lots:** **Start product file** gives the machine its number while you are still building it. Under **Still to record** you enter which motor and which lot went in; what is in stock and fits the version takes one click. Everything may stay empty and can be added later. Assembly never waits for it.

If the line was removed from the order in the meantime, report the machine finished all the same. It then goes to stock.

## Workload of production

The page **Manufacturing → Workload** is for companies that make parts or machines to order. It shows which machines are full in which week. Each company switches it on for itself, under **Administration → Companies**, at **What do you use?** with **See the workload of production**.

**Set up:** With **Machine group** you add what you want to plan, for example milling, turning and assembly. Machines or workplaces that can stand in for each other belong in one group. Enter how many there are and how many hours a day can really be used. Under **Services from the calculation** you choose whose hours count there. Maintenance and holidays are entered as a period.

**Shifts:** If you work in shifts, add them once with **Shifts**, with start, end and break. To begin, choose one, two or three shifts and change what does not fit. In the machine group you then tap on which days it works in which shift. The name of a shift switches Monday to Friday at once. NABS works out the hours. When two shifts overlap to hand over, the time they share counts only once. A night shift counts for the day on which it begins. If you change the times of a shift, that holds for every group that works in it. NABS does not plan who works in which shift.

**Holidays:** With **Holidays**, choose your country and region once and add your own days, such as company holidays. No machine group is planned on these days, and the week shows how many days are closed. If a group works anyway, enter other hours for it on that day. If your country is missing, enter the days yourself or [contribute it](https://github.com/notbs-org/core/tree/main/crates/nabs-company-day/holidays).

**Read:** The hours come from the calculations of the open orders; you enter nothing twice. NABS counts back from the delivery date and works everything out anew each time. Above 100% the week is too full; click it to see which orders fill it. The striped part is what open quotations would add. You can switch between figures and a chart. Every group takes first what is due first. If an order has to wait for that reason, it says **waits at** with the group, and the date includes the waiting. The free days between two steps stay only while there is time; when it gets tight, the part goes straight to the next machine. This holds for orders whose steps somebody saved. Nothing is moved by itself: whether you work overtime, give something to a supplier or talk to the customer is up to you.

**Work steps:** Open an order in the list to see its steps. When one is finished, **Report as done** is enough. When one begins, choose **Start**, or **Send away** for work outside. From that day on only what is left counts: by finished pieces, or else by the days since the start. If it was earlier, click the day and change it. If the sequence is different, or a part goes out for hardening, choose **Edit steps**. The same steps are in the order file on the tab **Work steps**. Orders without a calculation are listed under **Without hours** until you enter their steps.

**Planned and booked hours:** If you record working time, each open step has a clock. A click on it starts your time on that step and reports the step as begun, if you may do that. Below the step you see how many hours are booked and how many were planned. Hours booked on the order alone stand below the steps.

**Time per piece:** In **Edit steps** you can choose **Time per piece** instead of hours and enter the minutes per piece and to set up. When the quantity changes, the hours change with it; setting up counts once.

**Trying out:** With **Try out** you see what a decision means for the other orders. Drag a card into another week, or click it and choose the week. A quotation then counts as if it was sold. This also works from a calculation you are still writing. The plus gives a group more hours, for example on a Saturday, for one week or for several. Below you see for every order that matters when it is done now and in each way, and above each way how many days it gains in all. **Another way** puts a second and a third beside it. If an order stays too late although it is done earlier, the reason stands beside it: it must be done on the working day before the delivery. Only **Take over** saves the new start days and the hours. Quotations stay quotations.

**What would help:** When orders are too late, NABS works out whether a Saturday or another shift helps, and says how many fewer orders are then too late. **Try out** opens the suggestion for you to look at. The decision is yours.

**A machine stands still:** Click the pause sign beside the machine group and enter since when it stands and when it probably runs again. Until then its hours are missing, and longer as long as nobody chooses **Runs again**.

**Machines that report by themselves:** In the machine group, give each machine a name under **Machines by name**. A connected program then reports over the interface when it set up and ran for a work step and how many pieces were good or scrap. Beside the group you see which machine is working on what, and at the work step its time beside the planned one. The first report marks the step as begun; a person still reports it as done. When a machine stands still, the program reports that too, with the reason. The group then loses only that time; as long as the machine stands, its hours of today are missing. If the group works in shifts, only what falls into a shift counts. Machine time never counts as working time.

**Reporting only:** People in the workshop who start and finish steps or report a machine that stands still do not need the right to change the plan. Give them the role **Workshop**.

**Finishing with open steps:** If you report your work steps and one is still open when you report pieces finished, NABS names it and asks whether to finish anyway.

**Please check:** If reports do not fit together, the page names the orders, for example when a step was skipped, steps are open after the last piece, or the booked time is far from the plan. From there you open the times of the order. Nothing is blocked and nothing needs an approval.

**Days to spare:** Every order shows how many days it has left before its delivery date.

**Before the quotation:** In a calculation, choose **Show workload** to see when the work would be done.

**Can we do this?** If the calculation has hours, the quotation says when production would be done if it waits at the end of the queue. If that is too late for the requested date, you see whether going in front of others helps and who would then be too late, or whether more hours are enough. Delivery times of parts are not included. Nothing is saved.

Think in weeks, not minutes: the page shows where it gets tight and does not replace detailed scheduling of each machine.

## Order flow and order file

**Order flow** in the sidebar shows every open customer order across the full width, one column per stage, such as Procurement, Production, Delivery or Invoicing. You don’t move cards: the stage follows from what has been done. Orders at risk or blocked are marked and counted at the top, and so are orders **with unchecked date**. A click on a count shows only those orders. If a card says **Date not checked**, purchasing could not be read, for example because you lack the permission. Then you only know that the date has not been checked. If a part you make yourselves is still missing, it says **built in-house, date open**. An order stands in **Production** when nothing is left to buy and you still build it, or as soon as a work step has begun. **Work too late** means that the work steps from the workload do not end before the delivery date. This counts only once somebody has entered the steps or reported something. Filter by **Delivery date**, and with **Held up by** by the area where it is stuck: **Sales**, **Purchasing**, **Warehouse** or **Finance**. Switch from **Board** to **List** if you prefer.

A click on a card opens the **Order file**. On the order, switch at the top with **Order | Order file**. The file shows:

- the process bar and the **Linked records**, such as purchase orders and goods receipts,
- the **Timeline** with everything that happened, the **Lines** and the **Documents** to download,
- when there is a problem, a **Date at risk** or **Blocked** card with the reasons and the **Next step**, linked to the record it concerns.

### What an order has cost so far

The top of the order file shows material, labour, total costs and margin at a glance, so far and planned. What is over the plan is red. On the left, **Linked records** lead to the calculation, the quotation, assembly orders, purchase orders and invoices. Whoever may see calculations sees the costs.

The tab **Costs** compares in detail the calculation of the quotation with what has come up so far: material, labour and other, each **Planned**, **So far** and the **Difference**. You type nothing extra for it. Material comes from purchase orders, supplier invoices and stock parts at their purchase price, labour from the recorded hours. What is not known, such as a purchase price, is named. The margin is known once everything is delivered.

If you buy something for a project on a purchase order of its own, enter **For order** on the new purchase order. The purchase then counts towards the costs of that order.

### Internal order

For your own projects, such as a development, choose **Internal order** under **Sales → Orders** and say what it is about. The order collects working time and purchases. There is no invoice for it.

Only people who may view calculations see this tab. By default these are Administrator and Calculation, not Sales. Administrators change this under **Administration → Roles**.

## Mail in the work step

Incoming mail lands in the step it belongs to. The Quotations, Orders, Purchase orders, Supplier invoices and Goods receipts lists show a **New by mail** block at the top. Quotations, orders, invoices, purchase orders and supplier invoices have a **Mail** section with the conversation. There you can **Reply**, mark a mail **Done**, set its **Priority** or **Delete** it. Use **Assign** to link an unassigned mail to a record (see below).

With **Prepare**, the assistant prepares the next step from the mail: a quotation draft from a customer request, the order for a quotation from a customer order, or the dates on a purchase order from a supplier confirmation. You review the proposal and confirm it. When a customer orders without a quotation, **Create order** opens an order that is filled in; you check it and create it. If the order is in a PDF, NABS also reads the text of the attachment; it does not read scanned pictures without text. **Settle before saving** names different quantities, an existing order with the same order number, and articles that are not clear. All mail is under **Documents → Emails**. When you open a mail there, **Belongs to** leads to the customer and to every record it is assigned to.

Send the assistant a mail with a PDF, for example "Create the articles from this invoice", and it reads the file and proposes the articles. First enter under **Administration → Assistant mailbox**, **Allowed senders**, whose mail it accepts. Each mail shows whether it is open, done, ignored or rejected. Delete there what you no longer need.

### Assign a mail

Open the mail under **Documents → Emails** and choose **Assign**.

- If the sender address already belongs to a partner, or the mail names a record number, a **Suggestion** with the reason is shown at the top. **Choose** takes it.
- Otherwise type a number such as `SO-7` under **Record number**, or a name, code or number under **Partner**. Matches appear while you type.
- Then decide: **Link only this mail**, or **Tie the sender to … from now on**. With the second, further mail from that address goes to the partner by itself.
- If you don't know yet, choose **Still unclear**. The mail stays open under **Emails**.

## Check supplier invoices

Under **Purchase orders → Supplier invoices**, use **Upload invoice** for an XML e-invoice or a ZUGFeRD PDF. To take an e-invoice from **Emails**, use **Check as supplier invoice**. The invoice is compared with the purchase order and the goods receipt; price or quantity deviations are marked line by line. If the invoice is made out to another company, that is listed with the deviations as well.

Then decide: **Approve**, **Dispute** with a reason, or later **Mark paid**. With deviations, **Check the deviation** takes you there first; with **Approve anyway** you say why you accept them. Clear up a disputed invoice with **Write to the supplier**. Nothing is posted.

## What you can bill today

In **Sales → Orders**, choose **Ready to bill** under **Show**. You see every order with something delivered or done that is not billed yet, partial deliveries included. Or ask the assistant: “What can I bill today?”

### VAT and deliveries abroad

An invoice takes the VAT rate of the article for each line. If it should be different, open **Change VAT** while you create the invoice and choose another rate per line, or the case: **Delivery within the EU**, **Customer owes the VAT** or **Export**. The matching note then appears on the PDF and in the e-invoice. If a rate differs from the article, or another case fits the customer better, the preview tells you; one click takes the suggestion. You decide. If you are not sure, ask your tax advisor.

If the customer is abroad, the quotation and the order already say so. A tax-free delivery within the EU needs the customer’s **VAT ID**; enter it on the business partner. **Customs tariff number**, **country of origin** and **net weight** are kept on the article, in the section **Customs and shipping abroad** after **Edit**.

## Open items and the export for the tax advisor

**Finance → Open items** shows unpaid customer invoices (**Receivables**) and approved supplier invoices not yet paid (**Payables**). Tiles sum the amounts by days past due: **Not due**, **1–30 days**, **31–60 days**, **Over 60 days**. A click filters the list.

Under **Finance → Export for the tax advisor**, choose **Create new export**. Three steps lead you through: period, accounts, check. Choose the period (such as **Last month**) and customer or supplier invoices. You get a booking batch (CSV) and a ZIP with every invoice document. Under **Accounts (optional)** you enter the account numbers your tax advisor gives you; they are kept for the next export. **Without an account** names the invoices that still lack one. Once you have entered one account, the booking text of the remaining rows says **KONTO FEHLT** (account missing). You can export anyway. If customer invoices have no electronic invoice, the ZIP lists their numbers in **Ohne_E-Rechnung.txt**. If the period was exported before, choose whether to export only new invoices or all of them again.

Not Another Business System does not keep accounts. The amounts come straight from the invoices and payments; your tax advisor does the bookkeeping.

### Payments from the bank statement

Instead of typing in every payment, read the file from your bank. Each company switches this on for itself, under **Administration → Companies**, at **What do you use?** with **Take payments from the bank statement**.

1. Download the statement as **CAMT.053** (XML) from your online banking.
2. Open it under **Finance → Bank statement**. You only see incoming payments, each with the invoice it names.
3. Clear payments are already selected. Check them, select more or fewer, and record all selected ones with one click. Then you see the result and what is still open. Nothing is recorded without your click, and the file is not kept.

You decide the rest one by one:

- **Please check** gives the reason, for example a repeated line, another payer, or a text that speaks of a credit note or money going back.
- **No invoice named:** If the text names an order, only its invoice is proposed. Otherwise you see a proposal by amount and customer, or choose the invoice yourself.
- **Cash discount:** If exactly the agreed discount is missing and the money came in time, the payment is clear. If it came too late, the row asks whether you grant the discount anyway.
- **Other payer:** The text names an order, but somebody other than the customer paid. Nothing is selected then. If the money belongs there, choose the invoice yourself.
- **Several invoices:** If the payment is exactly what is open on the invoices it names, also less the cash discounts still in time, select it and each invoice gets its part. With any other amount, record the payment on the invoices.
- **More than is open:** Record the payment on the invoice.

Opening the same file twice does no harm: recorded payments stay marked **Recorded**, and a payment typed in by hand is marked **Probably recorded**.

## Create an article

Under **Master data → Articles**, **Register article** leads to the new article in four steps. Only the name and the article number in the first step are required; you can create the article from any step. The number is suggested from the name and you can change it. If you use number series, type the beginning, such as `MB-`, and click **Next free number with this beginning** in the field.

- **Units:** Stock is kept in the stock unit. If you buy or sell differently, give the conversion, for example 1 case = 12 pieces. Services are counted in hours or as a flat rate.
- **Attributes:** Choose an article class and its fields appear, for motors for example rated power and rated voltage. If an attribute is missing while you add a class, create it in the same form. The assistant can also prepare a class for you to confirm. You find ready-made classes under **Master data → Article classes → From template**: choose them, drop attributes, decide what is required, create them. What your company already has stays as it is. If a class is missing, you can [contribute it](https://github.com/notbs-org/core/tree/main/services/master-data/templates) for everybody.
- **Serial number or lot:** On the article you set whether every unit has a serial number or whether you record lots. You enter the lot at goods receipt, if you like.
- **Prices:** Sales price, purchase price, preferred supplier and VAT rate (19, 7 or 0%).
- **Sales text:** a formatted text to reuse in quotations.
- **Images, tags and files** are added in the same step.

A short video shows it: [Create and tag an article](/en/demos/#video-article).

### Read in articles and opening stock

You read in your articles and your opening stock from one single file, as CSV or Excel (XLSX), with at most 2,000 rows and 1 MB.

1. Upload the file under **Master data → Import**. You see every row: new, changed, unchanged or with an error. If the sales price, purchase price, supplier or lead time changes, the old and the new value are shown. Nothing is saved yet. For customers and suppliers, the columns **Contact**, **Email** and **Phone** fill the main contact. Write a country by its name or its code, so Austria or AT.
2. Import the rows. Rows with errors are skipped.
3. If the file has a column with the stock, or a sheet of its own for it, choose **Review and book stock**. The stock is only there once you book it. You need a warehouse for that.

The columns may have the names you probably use already:

| List                 | Recognized headings, for example                                                         |
| -------------------- | ---------------------------------------------------------------------------------------- |
| Articles             | Article no., Article number, Number, Name, Kind, Price, Sales price, Purchase price, VAT |
| Stock                | Article no., Article number, Number, Quantity, Counted, Stock, Shelf, Bin                |
| Customers, suppliers | Customer no. or Supplier no., Name, Street, Postal code, City                            |

German headings such as Artikelnummer, Menge, Bestand, Lagerplatz or Kundennummer work too. Columns that were not read are listed above the rows. You can download column templates on the same page. Write prices without a thousands separator, as 1250 or 1250.00: “1,250” is ambiguous.

If the stock of an article is wrong, enter under **Warehouses → Correct stock** what you counted in all: every location and what lies without one. If you counted only one location, choose to count that location there.

To read in only the stock, use the tab **Stock** under **Master data → Import**. If the column **Shelf** or **Bin** names a storage location the warehouse already has, the goods lie there right after booking. A location that is still missing is created by the booking; the check marks it as **New** first. If an article lies on several shelves, give each shelf a row of its own. For that you need the permissions to put stock away and to edit the warehouse, otherwise the column stays unread. The file replaces the stock with the counted quantity, it adds nothing to it. If goods came or went since the count, count again.

## Export lists

Next to the column settings, **Export** saves the list you see as **Excel (XLSX)** or **CSV**: with your search, filters and columns and every matching row, at most 10,000. It works for articles, business partners, quotations, calculations, orders, invoices and purchase orders, and also for a single quotation, calculation or bill of materials. A bill of materials also offers **Missing parts only**.

You can edit exported articles and business partners and read them back under **Master data → Import**. Only what you changed in the file changes. Use Excel for this: spreadsheet programs drop leading zeros when they open a CSV file.

## Organize with tags

Articles, partners, quotations, orders, purchase orders, bills of materials and documents can carry tags, for example “Fast mover”. Type `#Fast mover` in the search to find everything with that tag. To tag several articles or partners at once, select them in the list.

## Find articles

Search for “motor”, for example, and the search offers the matching article class with its filters. The characteristics that tell articles apart best come first, such as voltage or power.

Under **Master data → Articles**, **Product catalogue** lets you click your way there: first the category, then **Narrow by** a characteristic until the right article is left. People who may change characteristics decide with **Order of characteristics** what comes first.

## Articles, prices and serial numbers

An article shows an overview with picture, attributes, prices and stock, and next to it the **Bill of materials**, **Files** and **Versions and history**. In lists and order lines a symbol tells apart what lies on a shelf, such as a motor, and what is work, such as engineering. At the top, **Edit** changes the name, prices and supplier in one form. With **Add quantity price** you set prices by quantity: a different unit price from a given quantity on. Quotation and order lines then show “Price from …”. Proposed purchases point out when a slightly larger quantity costs less in total.

The **Key figures** on the article show how much was used in 12 months, how long the stock lasts, what is still to come and how long deliveries really take. **Bill of materials** also shows the delivered machines the article is built into.

**Master data → Check master data** lists articles without a class, sales price or supplier, and articles and partners that probably exist twice. Variants of a series with another size or type number do not count. Administrators can merge duplicates there. Nothing changes by itself.

### Several suppliers for one article

If several suppliers sell the same part, such as a standard part, it stays one article. Under **Further suppliers** you enter each with its article number, purchase price and lead time. Order proposals go to the preferred supplier. If you order from one of the others, the purchase order takes its number, price and lead time. The star makes a supplier the preferred one; the one before stays in the list with its number and price. The search finds the article by any of these numbers.

### Prices with or without VAT

Sales prices are net unless you set it differently. A shop with fixed retail prices chooses **Our sales prices include VAT** under **Administration → Letterhead**. A book at EUR 14.90 is then invoiced at exactly EUR 14.90, and the VAT it contains is worked out from that. Prices carry the note **incl. VAT**.

**Switch off what you do not need:** under **Administration → Companies**, each company chooses warehouse, manufacturing, working time and bank statement at **What do you use?** What is switched off leaves the menu; nothing is deleted.

**Small businesses under section 19 of the German VAT Act** tick the box under **Administration → Letterhead**. Quotations, orders and invoices then carry no VAT and name the reason. Ask your tax advisor whether this applies to you and whether the wording fits.

Set this before you enter prices: existing sales prices are not converted, they then count as prices incl. VAT. Purchase prices stay net. Saved quotations and orders stay as they are. Calculations are net and cannot be used in a quotation with prices incl. VAT.

### Purchase prices

Purchase prices, cost rates and the material costs of bills of materials are only shown to people with the permission **See and set purchase prices and costs**. By default, Administrator, Purchasing and Calculation have it. Sales and Warehouse see articles, purchase orders and bills of materials without these amounts. Administrators change this under **Administration → Roles**.

Whoever may see them finds under **Key figures** on the article how the purchase price developed: the last price with its supplier, the usual, lowest and highest price, and whether it is a **Low**, **Normal** or **High price**. Choose the period and the supplier.

## Delivered products and service cases

The **Service** area has two lists: **Service cases** with everything there is to do, and **Delivered products** with every machine and device you delivered with a serial number.

### The product file

Every product with a serial number has a **Product file**. It starts with assembly, or with delivery at the latest, and shows what is inside, what went to whom and when, and what has happened since. If an assembly has its own file, its parts join the machine's file when it is built in. You find it under **Service → Delivered products**, or by typing the serial number into the search. The file shows the **Life story** with mail and documents, what is **Installed now** and what was delivered.

With **Edit details** you record on the product or on a part whatever else matters, such as the firmware version or the drive maker's serial number. The search finds the machine by these too.

Filter **Delivered products** by where they stand: **Being commissioned**, **Under warranty** or **Warranty over**.

### A service case

1. If something does not work, add a **New service case** in the file: what is wrong, who takes care of it and by when. From a customer's mail, use **Create service case**: what they write and who reported it are filled in already.
2. **Service → Service cases** lists every open case, the most urgent first. The filter **Done** shows the completed ones, newest first.
3. When the work is done, choose **Record work and close** in the file. Replaced parts are then listed under **Installed now**.

You can also add a case under **Service**, in the list of service cases, and choose the product there.

For work without a service case, such as maintenance, choose **Record work** in the file. For the kind **Part replaced** you enter the old and the new part. If the old one was never recorded, the new one is enough. Attach photos and files in the same window; they are then filed with the product. If the customer pays for the work, you create an order from it.

### Spare parts and maintenance

**Spare part:** Beside every part under **Installed now**, a button starts an order for this spare part. Customer, article and product are filled in already. The file lists every order for the product.

**Maintenance:** With **Set maintenance interval** you say every how many months a product is serviced. It counts from the last maintenance recorded, before that from the acceptance or the delivery. 30 days ahead the maintenance shows under **Today**.

### Commissioning and warranty

A **commissioning** is a service case of that kind. You can record work on it several times, including a test run that was stopped. It is only finished when you record that the customer accepted the product. The warranty runs from that day, or from the delivery if there was no commissioning.

You set once for all products how long it runs: under **Service → Delivered products** with **Warranty**. If something else was agreed for one product, choose **Set the end** in its file.

## Customer and supplier file

Under **Master data → Business partners**, open a partner. The page shows the file first, with the key figures on top; address and terms are under **Master data**.

- **To do** comes first: for example an overdue invoice, an unanswered mail or a purchase order that arrives later than a customer order needs it. Each line names the next step and links the record.
- The timeline shows quotations, orders, deliveries, invoices, purchase orders, goods receipts and mail with this partner, newest first.
- **Figures** sum things up: for a customer revenue, open items and open orders; for a supplier open purchase orders, **Delivered on time** and open supplier invoices.

Sections your role may not read are left out with a note instead of looking empty.

### Notes with a reminder

With **Add note** you record what was agreed. Under **Remind me on** you can choose a day. From then on the note is on your start page, and for everybody in the file under **To do**, until somebody chooses **Done**. Everybody who may see business partners reads the notes on the **Notes** tab. You can change only your own. You can delete your own; those of others only if you may edit business partners. The assistant knows the notes, too, and prepares a new one if you ask.

### Contacts

On the right of the file are the contacts with role, phone and e-mail, up to 20 per customer or supplier. The first is the main contact: documents and mails go there. If several have an e-mail address, you choose who gets a mail when you send it.

## Shelves

In a small shop the storage locations are the shelves. On an article, **Stock on shelves** shows how many pieces lie on which shelf and how many lie **On no shelf** yet. With the permission to put stock away, **Move** takes pieces to another shelf. A goods receipt suggests the shelf where the article already lies. The search at the top finds shelves too.

You create the shelves in the warehouse layout under **Warehouses**. If you have only one warehouse, it opens there at once.

To refill bins, set up a replenishment point under **Kanban replenishment**: article, container size, from where to where. You are asked for a version only if several are in stock.

## Movements and stock age

Open a warehouse, and you see the stock first; journal, counts and layout are views of their own beside it. The **Movement journal** shows every booking: goods receipt, shipment, assembly, move and stock correction, with shelf and document number. **Booked by** says who did it. If that account no longer exists, it says **Account removed**. Receipts, shipments, assemblies and corrections booked before release 2026.12.23.10 are not in it.

**Warehouses → Stock age** shows **Slow movers**, articles without an issue for a longer time, and what is **Longest in stock**.

## Print the parcel label

At every delivery of an order, **Label** opens a PDF in the size of the label roll, with the address for the parcel.

The QR code holds only the number. With the cursor in the search, a hand scanner finds the delivery.

## The bill of materials on the article

Assemblies carry an icon in the article list. The filter shows only assemblies or only parts if you like. It leads straight to the **Bill of materials** on the article: every level as a tree, with quantity per assembly, total quantity and stock. Enter a quantity under **Pieces to build**, and **Calculate** shows what you need for it. A click on an assembly opens its own bill of materials, and the path at the top leads back. If there is only a draft, it is marked as one. Video: [The bill of materials on the article](/en/demos/#video-bom).

### One version for the article and its bill of materials

An article and its bill of materials carry the same version, for example v1.2. When you release a changed bill of materials you answer one question: does the new version fit wherever the old one did? Yes turns v1.2 into v1.3, no turns it into v2.0. So only what has the same first number and is at least as new as planned fits into a machine.

### Parts in metres or kilograms

You count cable, hose or granulate in its own unit. Set it as the stock unit of the article, for example `M` or `KG`. In the bill of materials you then say what one piece takes, such as 2.35 M, with at most three decimals. Needs, purchase orders, goods receipts, stock and assembly go on in the same unit.

When you import from a file, the unit is in the column `stock_unit`. Finished articles, quotations, orders and shipments stay whole pieces. Once a version after v1.0 is released, the stock unit can no longer change.

## BOM workbench

Under **Manufacturing → BOM Explorer**, open a bill of materials. The workbench shows tiles at the top: **Material cost**, **Bought parts**, **Assemblies**, parts **Without supplier**, parts **Not in stock** and the **Findings**.

- **Structure:** every level as a tree, with pieces per assembly and per unit, unit price and cost. Icons mark missing suppliers, missing stock and findings. **Only problems** hides everything else.
- **Compare:** two versions side by side. You see which parts were added, removed or changed or come in a new version, and what that costs. Under **Now** you see beside each changed part whether it is already ordered, in the warehouse or being built, with the way to the purchase order and the assembly order. Above it NABS names the open assembly orders that still build the other version. They keep their bill of materials; what happens with them is for you to decide.
- **Analysis:** the plausibility check against a **reference**, a released version you know to be right. It reports parts that are missing, quantities far off (from 1.5 times or below two thirds), parts replaced by one at least 20 % dearer or cheaper, extra parts, parts without a price or main supplier, and material costs 10 % or more off.

**Mark as reference** makes a released version the reference; you need the permission to release BOMs. **Explain with the assistant** puts the findings into words. The check itself works without AI and changes nothing: you decide what to correct.

## API access and BOM import

Other systems, such as a CAD or PDM system, use the same API as the Workspace. An administrator creates an access with a name and roles under **Administration → API accesses**. The role **Engineering** is made for design work: it creates articles and draft bills of materials and releases nothing, and does not rename anything. Only administrators rename existing articles, also through an interface or a file. The **Secret** is shown once; if it is lost, **New secret** creates another. Everything the system does is recorded under the access's name. An API access never manages users or roles.

With `POST /v1/manufacturing/boms:import` the other system sends a whole bill of materials in one call. Missing articles are registered and empty facts such as the purchase price or the net weight are filled; the import never overwrites stored facts. The result is drafts. On the draft, **Imported from another system** shows who sent it, the CAD revision, the drawing number and the import report with new articles, deviations and the plausibility check. A person releases it. How to set up an access and call the import: [Access for other systems](https://github.com/notbs-org/core/blob/main/docs/api-access.md).

## Files without a record

When you open a document, you see the file at once. Its details, links and older versions are beside it.

Put a file that belongs to nothing yet under **Documents → Unassigned**. Files you give the assistant land there too. **Assign** has one search for all records: type a number, an article, a customer or a supplier, and choose from the suggestions. The file then disappears there. On a document's page, **Link to another record** adds more in the same way. **Create article from it** hands it to the assistant.

## Working with the assistant

The input at the top of every page takes searches and questions in your own words. **Ctrl+Enter** (Mac: **Cmd+Enter**) sends the text straight to the assistant. For example:

- “What needs my attention today?”
- “What arrives tomorrow?”
- “Overdue invoices”
- “Revenue this month”
- “Top customers”
- “What can I bill today?”
- “When will SO-12 be delivered?”
- “My note says SO-12, 2 motors. Is that right?”
- “Which supplier is unreliable?”
- “Where is PRT-3017?”
- “How many customers do we have?”
- “Which orders are at risk?”
- “What was paid on this invoice?”
- “Reorder everything below its minimum stock”
- “Who is our contact at Sample Construction?”
- “Send order confirmation SO-15 to the customer”

The assistant answers with a short sentence and a small table, names the records it used and offers follow-up questions. For an order, it also reads the order file and says what is not recorded there, for example whether the goods reached the customer. Numbers of orders, quotations, purchase orders and articles open the record. **Copy customer text** takes over a text meant for the customer. You can simply ask on: it knows the last questions and answers and still knows what it looked up for them, and asks back when several orders fit or you name none. If a figure is not in your records, it says so first. “What needs my attention today?” gives you the most important items of your start page. It only sees what you may see. With a [connected AI model](../ai-model/) it understands questions in your own words and looks up what it needs. Without a model, or when the model does not answer, it answers most of these examples the simple way and says so.

The assistant opens as a side panel next to the page you are on and knows the open record. When something should change, it shows you a **proposal**. You choose **Apply**, **Edit** or **Discard**; a proposal stays open for a day. If you need several steps, say everything at once, such as “Quotation SQ-12 is accepted, create the order and order the missing parts”. With an AI model it prepares one step after the other: as soon as you apply one, it goes on by itself. For an invoice it prepares the mail to the customer, with the e-invoice beside the PDF. When a purchase order is overdue, its mail asks the supplier when the goods arrive. It creates a new customer with contact and address in one step. Nothing changes without a person. Everything also works without the assistant, through the sidebar.

### Give it a file

Drop the file on the panel and say what should happen with it, such as “Order this”.

- **A customer’s inquiry:** If it contains article numbers with quantities, such as “4 x SPR-2001”, the assistant prepares the draft quotation at your sales prices. If the company is one of your customers, it is filled in; otherwise you choose the customer later.
- **A supplier’s offer:** With “Order this” it prepares the purchase order draft. It finds articles by the supplier’s article number or your own. What it cannot match for certain, it lists for you to check.
- **A data sheet:** It reads labelled facts such as article number, price and lead time and proposes an article.

All three work without an AI model; check the details before you apply them. Video: [From an inquiry to a quotation](/en/demos/#video-assistant).

## Connect your own AI program

You can connect an AI program on your computer over the Model Context Protocol (MCP) and ask it about orders, stock or invoices. It works with exactly your rights. It does not get internal calculations.

**Where the data goes:** What the program reads goes to the model set up in that program, possibly outside your company. The AI settings of Not Another Business System do not apply to it. That is why the connection is **off** until an administrator switches it on for the company under **Administration → API & AI programs**.

1. Choose **Own AI programs** in the account menu and copy the address.
2. In your program, add an MCP server with this address (type: remote or HTTP).
3. Sign in in the browser and allow access.

### Let it prepare changes

With the second switch, **Programs may prepare changes**, the administrator allows more than reading. The program can then prepare a job from the inquiry to the delivery: customer, article and bill of materials, issuing and accepting the quotation, order, purchase order, goods receipt (also a part of it), assembly and shipping, as well as mails and service cases. It creates a bill of materials only as a draft; a person has to release it. A machine with its assemblies comes as one proposal: the card shows which bills of materials are new and which exist already. This switch is off at first too.

Nothing is written by that. The program gives you a link that opens the proposal in Not Another Business System. You check it and choose **Apply** or **Discard**. The program then sees that you applied it and goes on with the new number. A proposal stays open for a day. A program cannot prepare users, roles or company details.

### Which tools there are

Your program gets the list of tools with their descriptions by itself when it connects. It only sees what your rights allow.

**Look up:** articles, prices and stock, bills of materials, customers and suppliers, quotations, orders, purchase orders, invoices, open items, revenue, service cases and documents. With `compare_parts_list` it compares a parts list with your articles: what exists, what is missing and what differs. Nothing is changed by that.

**Prepare**, when the second switch is on:

| What                                                                                     | Tool                                                                                                                            |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Customer or supplier                                                                     | `propose_partner`                                                                                                               |
| One article or up to 100 in one list, with prices, supplier, class, attributes and tags  | `propose_article`, `propose_articles`                                                                                           |
| Bill of materials as a draft, up to 100 lines                                            | `propose_bill_of_materials`                                                                                                     |
| Create a quotation, issue it, accepted or declined                                       | `propose_quotation`, `propose_quotation_issue`, `propose_quotation_decision`                                                    |
| Order from the quotation, delivery date, cancel the open rest                            | `propose_order_from_quotation`, `propose_order_delivery_date`, `propose_cancel_open_rest`                                       |
| Purchase orders for an order, for stock or below the minimum, issue them, confirmed date | `propose_purchase_orders`, `propose_stock_purchase`, `propose_reorder`, `propose_purchase_order_issue`, `propose_supplier_date` |
| Goods receipt, counted stock                                                             | `propose_goods_receipt`, `propose_stock_correction`                                                                             |
| Assembly order, completion, shipment                                                     | `propose_assembly_order`, `propose_assembly_completion`, `propose_shipment`                                                     |
| Mail with the document                                                                   | `propose_quotation_mail`, `propose_invoice_mail`, `propose_purchase_order_mail`                                                 |
| Service case, own working time, tag                                                      | `propose_service_case`, `propose_working_time`, `propose_tag`                                                                   |

With `open_proposals` the program sees what still waits for you, with `proposal_status` what became of it. It can add proposals as long as fewer than 48 wait for you. A list of articles counts as one proposal; it needs the right to import master data. If the list names an article that already exists, it can propose supplier, purchase price, lead time, attributes and tags; you see the old and the new value. Everything else about it stays, the sales price too. For purchase prices your role needs the right to see them.

You define classes and attributes yourselves. The program only takes what your company has and tells you what does not fit. Your role needs the right to assign classes and attributes, and for tags the right to assign tags.

### Disconnect

Disconnect a program on the page **Own AI programs**. Programs whose sign-in returns to a web address instead of your computer cannot connect.

## Administration

Administrators find these areas under **Administration**:

| Area                | What you do there                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Setup               | Open the list **Set up your company** again: what is done and what is still missing.                                                                   |
| Users               | Invite people, disable accounts, see invitations and the last sign-in, mark someone away.                                                              |
| Roles               | A matrix of what each role may do. Permissions new in a release are marked.                                                                            |
| Companies           | See your companies, choose making or trading, switch on working time and the bank statement.                                                           |
| Letterhead          | Company name, address, tax number, VAT ID and logo for the PDFs, sales prices with or without VAT. Without a tax number or VAT ID there is no invoice. |
| Mail                | Mailboxes for incoming (IMAP) and outgoing (SMTP) mail, each with its purpose.                                                                         |
| Assistant mailbox   | Choose whose mails the assistant may work on.                                                                                                          |
| Documents & storage | See files, storage used and the state of indexing.                                                                                                     |
| API & AI programs   | Switch on own AI programs; create accesses for other systems, renew the secret, delete an access.                                                      |
| AI & models         | Choose the assistant routing, check models and connections, see the monthly budget.                                                                    |
| System              | Review checks and releases. With Diagnostics and the host agent, confirm an update with a backup.                                                      |

If only one person works in your company, switch on **I work alone**; you switch it off again under **Administration → Companies**.

The overview shows when a mailbox stops fetching mail and, with Diagnostics and the host agent, the free disk space and the last backup.

### Invite a person

1. Under **Administration → Users**, choose **Add a person** and enter their e-mail address and roles. They sign in with this address later.
2. You get a link. Send it with **Send by e-mail**, or copy it with **Copy link** and pass it on yourself.
3. The person opens the link, sets a password (at least 12 characters) and signs in.

The link works once, for seven days. In the list, **Last sign-in** shows who is invited and until when the link works, and later when somebody last signed in.

If the link has expired or someone forgot their password, choose **Reset password** on their page and pass on the new link. The old link and the old password stop working right away.

Invitations go through the mailbox with the purpose **System mail (invitations)**. You add it under **Administration → Mail**; it only sends and needs no inbox. Without it, Not Another Business System uses the general mailbox. If there is none, copy the link.

### Text on the sign-in page

Under **Administration → Letterhead**, enter a text below **Sign-in page**, for example the company's name. It then appears above the sign-in form. Everyone who opens the page can read it, so write nothing confidential. The text applies to the whole installation, even if it runs several companies.

### AI & models

**Administration → AI & models** shows whether the assistant reaches a model. Each model lists its last successful call and last error; **Test the connection** checks right away. **Models of the assistant** shows which model is saved for which task and which one is in use. **Change models** picks another one and saves it. You also see the **Shared monthly budget** and the state of the document search.

The operator sets up models, connections and the budget on the server: [Connect an AI model](../ai-model/). Without a model the assistant only answers questions it recognizes clearly, such as a delivery date or the stock of an article; everything else keeps working.

The release name in the footer, such as `2026.12.19.4`, opens the build of every service and what’s new. How updates and backups work on the server: [Updates and backups](../updates-and-backups/).
