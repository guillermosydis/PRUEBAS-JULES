package com.company.weather.service;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDate;

@Service
public class ReportService {

    public byte[] generateExcelReport(LocalDate startDate, LocalDate endDate) {
        try (Workbook workbook = new XSSFWorkbook(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Sheet sheet = workbook.createSheet("Weather Report");

            // Header
            Row headerRow = sheet.createRow(0);
            String[] columns = {"Date", "Temperature", "Wind Speed", "UV Index"};
            for (int i = 0; i < columns.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columns[i]);
            }

            // Dummy Data
            Row row = sheet.createRow(1);
            row.createCell(0).setCellValue(startDate.toString());
            row.createCell(1).setCellValue(25.5);
            row.createCell(2).setCellValue(15.0);
            row.createCell(3).setCellValue(5);

            workbook.write(out);
            return out.toByteArray();
        } catch (IOException e) {
            throw new RuntimeException("Error generating Excel report", e);
        }
    }

    public byte[] generatePdfReport(LocalDate startDate, LocalDate endDate) {
        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            PdfWriter writer = new PdfWriter(out);
            PdfDocument pdf = new PdfDocument(writer);
            Document document = new Document(pdf);

            document.add(new Paragraph("Weather Corporate Report"));
            document.add(new Paragraph("Period: " + startDate + " to " + endDate));

            float[] columnWidths = {1, 1, 1, 1};
            Table table = new Table(columnWidths);
            table.addHeaderCell("Date");
            table.addHeaderCell("Temp");
            table.addHeaderCell("Wind");
            table.addHeaderCell("UV");

            table.addCell(startDate.toString());
            table.addCell("25.5°C");
            table.addCell("15 km/h");
            table.addCell("5");

            document.add(table);
            document.close();
            return out.toByteArray();
        } catch (IOException e) {
            throw new RuntimeException("Error generating PDF report", e);
        }
    }
}
